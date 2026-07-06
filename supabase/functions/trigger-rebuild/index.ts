import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const COOLDOWN_MS = 5 * 60 * 1000; // 5 dakika

function corsHeaders(origin: string | null): HeadersInit {
  const allowed = Deno.env.get("STUDIO_URL") ?? "";
  // Geliştirme ortamında localhost'a da izin ver
  const ok =
    origin === allowed ||
    (origin?.startsWith("http://localhost:") ?? false) ||
    (origin?.startsWith("http://127.0.0.1:") ?? false);
  if (!ok) return {};
  return {
    "Access-Control-Allow-Origin": origin ?? "",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

function jsonResponse(cors: HeadersInit, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const cors = corsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }

  if (req.method !== "POST") {
    return jsonResponse(cors, { error: "Method not allowed" }, 405);
  }

  // JWT doğrulama
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return jsonResponse(cors, { error: "Unauthorized" }, 401);
  }

  // Editör JWT ile Supabase client — is_editor() ve rate-limit sorgusu için
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    { global: { headers: { Authorization: authHeader } } },
  );

  // is_editor() kontrolü
  const { data: isEditor, error: editorErr } = await supabase.rpc("is_editor");
  if (editorErr || !isEditor) {
    return jsonResponse(cors, { error: "Forbidden: is_editor() false" }, 403);
  }

  // Rate limit — ATOMİK: claim_rebuild_slot() kilit altında kontrol + insert
  // yapar (migration 0019). Eski check-then-act yarışı kapatıldı: iki eşzamanlı
  // istekten yalnız biri slot alır; kaydı da fonksiyon kendisi düşer.
  const { data: slotId, error: slotErr } = await supabase.rpc("claim_rebuild_slot", {
    cooldown_seconds: Math.floor(COOLDOWN_MS / 1000),
  });
  if (slotErr) {
    console.error("claim_rebuild_slot error", slotErr.message);
    return jsonResponse(cors, { error: "Rate-limit kontrolu basarisiz." }, 500);
  }
  if (slotId === null || slotId === undefined) {
    return jsonResponse(cors, { error: "Rate limited. 5 dakika icinde tek rebuild." }, 429);
  }

  // GitHub repository_dispatch
  const ghRepo = Deno.env.get("GITHUB_REPO") ?? ""; // "owner/repo" formatı
  const ghPat = Deno.env.get("GITHUB_PAT") ?? "";

  const serviceClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

  // Dispatch başarısız olursa alınan slot geri bırakılır (cooldown boşa yanmasın)
  async function releaseSlot() {
    await serviceClient.from("rebuild_log").delete().eq("id", slotId);
  }

  if (!ghRepo || !ghPat) {
    await releaseSlot();
    return jsonResponse(cors, { error: "GitHub yapilandirmasi eksik." }, 500);
  }

  const ghResp = await fetch(`https://api.github.com/repos/${ghRepo}/dispatches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ghPat}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ event_type: "content-updated" }),
  });

  if (!ghResp.ok) {
    const ghBody = await ghResp.text().catch(() => "");
    console.error("GitHub dispatch error", ghResp.status, ghBody);
    await releaseSlot();
    return jsonResponse(cors, { error: "GitHub dispatch basarisiz." }, 502);
  }

  return jsonResponse(cors, { ok: true, message: "Rebuild tetiklendi. Vitrin 2-4 dakikada guncellenecek." });
});
