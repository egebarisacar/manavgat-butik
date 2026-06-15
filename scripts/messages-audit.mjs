#!/usr/bin/env node
/**
 * messages-audit — statik sözlük denetimi
 * TR anahtarları diğer 4 dilde de var mı? Fazla anahtar var mı?
 * Kullanım: node scripts/messages-audit.mjs
 */

import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const LOCALES = ["en", "de", "ru", "uk"];

// Marka adı gibi kasıtlı olarak aynı bırakılan değerler
const ALLOWLIST = [
  "Manavgat Butik",
  "Manavgat",
  "WhatsApp",
  "KVKK",
  "Shopier",
  "TR",
  "EN",
  "DE",
  "RU",
  "UK",
  "Unisex",
  "Min",
];

// Tamamı TR-özel olan namespace'ler — vitrin dil dosyalarında bulunması gerekmez.
// Admin paneli yalnız TR konuşan mağaza sahibi tarafından kullanılır.
const NAMESPACE_IGNORE = new Set(["admin"]);

function flatKeys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    // Ignore edilen namespace: sadece üst seviye namespace kontrol edilir
    const topNs = key.split(".")[0];
    if (NAMESPACE_IGNORE.has(topNs)) return [];
    return typeof v === "object" && v !== null ? flatKeys(v, key) : [key];
  });
}

function getValue(obj, key) {
  return key.split(".").reduce((o, k) => o?.[k], obj);
}

function load(file) {
  return JSON.parse(readFileSync(join(root, file), "utf8"));
}

const tr = load("messages/tr.json");
const trKeys = flatKeys(tr);
let errors = 0;

for (const locale of LOCALES) {
  const msgs = load(`messages/${locale}.json`);
  const localeKeys = flatKeys(msgs);
  const trSet = new Set(trKeys);
  const locSet = new Set(localeKeys);

  for (const key of trKeys) {
    if (!locSet.has(key)) {
      console.error(`[audit] EKSIK: ${locale}.json → ${key}`);
      errors++;
    }
  }
  for (const key of localeKeys) {
    if (!trSet.has(key)) {
      console.error(`[audit] FAZLA: ${locale}.json → ${key} (tr.json'da yok)`);
      errors++;
    }
  }

  // Uyarı: çevrilmemiş görünen değerler (bilgi amaçlı, hata değil)
  for (const key of trKeys) {
    const trVal = getValue(tr, key);
    const locVal = getValue(msgs, key);
    if (typeof trVal === "string" && trVal === locVal) {
      if (!ALLOWLIST.some((a) => trVal.includes(a))) {
        console.warn(`[audit] UYARI (çevrilmemiş?): ${locale} → ${key} = "${trVal}"`);
      }
    }
  }
}

if (errors > 0) {
  console.error(`\n[audit] ${errors} hata. Lütfen messages dosyalarını düzeltin.`);
  process.exit(1);
}
const total = trKeys.length;
console.log(`[audit] OK: ${LOCALES.length} dil × ${total} anahtar — sözlük tutarlı.`);
