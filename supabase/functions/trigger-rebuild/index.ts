import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const COOLDOWN_MS = 5 * 60 * 1000; // 5 dakika

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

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

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const cors = corsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  // JWT doğrulama
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { ...cors, "Content-Type": "application/json" },
    });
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
    return new Response(JSON.stringify({ error: "Forbidden: is_editor() false" }), {
      status: 403,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }

  // Rate limit: son 5 dakika içinde rebuild var mı?
  const { data: lastRow } = await supabase
    .from("rebuild_log")
    .select("triggered_at")
    .order("triggered_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (lastRow) {
    const elapsed = Date.now() - new Date((lastRow as { triggered_at: string }).triggered_at).getTime();
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      return new Response(JSON.stringify({ error: `Rate limited. ${waitSec}s bekleyin.` }), {
        status: 429,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }
  }

  // GitHub repository_dispatch
  const ghRepo = Deno.env.get("GITHUB_REPO") ?? ""; // "owner/repo" formatı
  const ghPat = Deno.env.get("GITHUB_PAT") ?? "";

  if (!ghRepo || !ghPat) {
    return new Response(JSON.stringify({ error: "GitHub yapılandırması eksik." }), {
      status: 500,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }

  const ghResp = await fetch(`https://api.github.com/repos/${ghRepo}/dispatches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ghPat}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ event_type: "vitrin-rebuild" }),
  });

  if (!ghResp.ok) {
    const ghBody = await ghResp.text().catch(() => "");
    console.error("GitHub dispatch error", ghResp.status, ghBody);
    return new Response(JSON.stringify({ error: "GitHub dispatch başarısız." }), {
      status: 502,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }

  // rebuild_log'a service_role ile kayıt düş
  const serviceClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();
  await serviceClient.from("rebuild_log").insert({ triggered_by: user?.id ?? null });

  return new Response(JSON.stringify({ ok: true, message: "Rebuild tetiklendi. Vitrin 2-4 dakikada guncellenecek." }), {
    status: 200,
    headers: { ...cors, "Content-Type": "application/json" },
  });
});
