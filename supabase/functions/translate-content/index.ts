// supabase/functions/translate-content/index.ts
// Deploy: supabase functions deploy translate-content --no-verify-jwt
// Güvenlik: x-translate-secret başlığı (Vault'tan; trigger ile paylaşılır)

import { createClient } from 'npm:@supabase/supabase-js@2';

const TARGETS = ['en', 'de', 'ru', 'uk'] as const;
type Locale = typeof TARGETS[number];

const DEEPL_LANG: Record<Locale, string> = { en: 'EN', de: 'DE', ru: 'RU', uk: 'UK' };

// İzlenen tablo → izin verilen alan listesi (K5)
const ALLOWED: Record<string, string[]> = {
  products:       ['name', 'description'],
  categories:     ['name'],
  filters:        ['name'],
  filter_options: ['label'],
  sort_options:   ['label'],
};

// Zamanlama-güvenli karşılaştırma: iki değer önce SHA-256'ya indirgenir
// (uzunluk sızıntısı yok), sonra sabit sürede XOR ile kıyaslanır.
async function safeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const va = new Uint8Array(ha);
  const vb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
  return diff === 0;
}

Deno.serve(async (req) => {
  // Güvenlik: yalnız DB trigger'ının bildiği gizli başlık (timing-safe kıyas;
  // sır tanımsızsa istek her koşulda reddedilir)
  const expected = Deno.env.get('TRANSLATE_HOOK_SECRET');
  const provided = req.headers.get('x-translate-secret');
  if (!expected || !provided || !(await safeEqual(provided, expected))) {
    return new Response('forbidden', { status: 403 });
  }

  const { table, id, fields } = await req.json() as {
    table: string;
    id: string;
    fields?: string[];
  };

  if (!ALLOWED[table]) return new Response('bad table', { status: 400 });

  const cols: string[] = (fields ?? ALLOWED[table]).filter(
    (f: string) => ALLOWED[table].includes(f),
  );

  const sb = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  const { data: row, error } = await sb
    .from(table)
    .select(cols.join(','))
    .eq('id', id)
    .single();

  if (error || !row) return new Response('row not found', { status: 404 });

  const texts = cols.map((c) =>
    String((row as Record<string, unknown>)[c] != null
      ? ((row as Record<string, Record<string, string>>)[c]?.tr ?? '')
      : ''),
  );

  if (texts.every((t) => !t.trim())) {
    return new Response('nothing to translate', { status: 200 });
  }

  // ── Çeviri: DeepL birincil; 456 (kota) veya herhangi HTTP hatasında Google fallback
  let provider = 'deepl';
  const out: Record<Locale, string[]> = { en: [], de: [], ru: [], uk: [] };

  try {
    for (const t of TARGETS) {
      out[t] = await translateDeepL(texts, DEEPL_LANG[t]);
    }
  } catch (e) {
    console.warn(`DeepL devre dışı (${(e as Error).message}); Google fallback deneniyor`);
    provider = 'google';
    try {
      for (const t of TARGETS) {
        out[t] = await translateGoogle(texts, t);
      }
    } catch (g) {
      await logJob(sb, table, id, 'error', provider, (g as Error).message);
      return new Response('both providers failed', { status: 502 });
    }
  }

  // ── jsonb merge: yalnız hedef dil anahtarları yazılır, tr dokunulmaz (K4 döngü kilidi)
  const patch: Record<string, unknown> = {};
  cols.forEach((c, i) => {
    patch[c] = {
      ...(row as Record<string, Record<string, string>>)[c],
      en: out.en[i],
      de: out.de[i],
      ru: out.ru[i],
      uk: out.uk[i],
    };
  });

  const { error: upErr } = await sb.from(table).update(patch).eq('id', id);
  await logJob(sb, table, id, upErr ? 'error' : 'done', provider, upErr?.message ?? null);
  if (upErr) return new Response(upErr.message, { status: 500 });

  // ── Statik siteyi yeniden inşa et
  await githubDispatch();
  return new Response('ok');
});

// ── DeepL Free API
async function translateDeepL(texts: string[], target: string): Promise<string[]> {
  const res = await fetch('https://api-free.deepl.com/v2/translate', {
    method: 'POST',
    headers: {
      'Authorization': `DeepL-Auth-Key ${Deno.env.get('DEEPL_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: texts, source_lang: 'TR', target_lang: target }),
  });
  if (res.status === 456) throw new Error('DEEPL_QUOTA_456'); // aylık limit doldu
  if (!res.ok) throw new Error(`deepl_http_${res.status}`);
  const j = await res.json() as { translations: { text: string }[] };
  return j.translations.map((t) => t.text);
}

// ── Google Cloud Translation v2
async function translateGoogle(texts: string[], target: string): Promise<string[]> {
  const key = Deno.env.get('GOOGLE_API_KEY');
  const res = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${key}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: texts, source: 'tr', target, format: 'text' }),
    },
  );
  if (!res.ok) throw new Error(`google_http_${res.status}`);
  const j = await res.json() as { data: { translations: { translatedText: string }[] } };
  return j.data.translations.map((t) => t.translatedText);
}

// ── translation_jobs log
async function logJob(
  // deno-lint-ignore no-explicit-any
  sb: any,
  table: string,
  id: string,
  status: string,
  provider: string,
  error: string | null,
) {
  await sb.from('translation_jobs').insert({
    table_name: table,
    row_id:     String(id),
    status,
    provider,
    error,
  });
}

// ── GitHub repository_dispatch → Pages rebuild
async function githubDispatch() {
  const repo = Deno.env.get('GH_REPO'); // örn: "egebaris/manavgat-butik"
  const pat  = Deno.env.get('GH_PAT');
  if (!repo || !pat) return; // yapılandırılmadıysa sessizce geç
  await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
    method:  'POST',
    headers: {
      'Authorization': `Bearer ${pat}`,
      'Accept':        'application/vnd.github+json',
    },
    body: JSON.stringify({ event_type: 'content-updated' }),
  }).catch(() => {}); // best-effort; hata siteyi etkilemez
}
