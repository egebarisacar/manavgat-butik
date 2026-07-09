/**
 * Faz 16 (Bölüm 97, 16E) — AutoLocaleRedirect regresyon testleri.
 *
 * Otomatik dil yönlendirmesinin üç garantisini doğrular:
 * (a) tarayıcı dili desteklenen bir locale'e işaret ediyorsa TEK hopla o
 *     locale'e geçilir (döngü yok);
 * (b) switcher'ın kaydettiği tercih (mb_locale_pref) navigator'dan ÖNCELİKLİDİR
 *     (aksi halde TR seçen Alman-tarayıcılı kullanıcı /de'ye geri sıçrar);
 * (c) desteklenmeyen bir tarayıcı dili → yönlendirme yok, mevcut sayfada kal.
 */

import { test, expect } from "@playwright/test";

test.describe("AutoLocaleRedirect — navigator-öncelikli yönlendirme", () => {
  // Almanca tarayıcı context'i — pref yokken /tr → /de beklenir.
  test.use({ locale: "de-DE" });

  test("de-context: /tr → tek hop /de (döngü yok)", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await page.waitForURL(/\/de(?:\/|$|\?)/, { timeout: 8000 });
    expect(page.url()).toMatch(/\/de(?:\/|$|\?)/);

    // Tek-atım bekçisi: bir süre sonra da /de'de sabit kalmalı (geri sıçrama yok).
    await page.waitForTimeout(800);
    expect(page.url()).toMatch(/\/de(?:\/|$|\?)/);
  });

  test("mb_locale_pref=tr tohumlu: /tr'de kalınır (switcher-saygısı)", async ({ page }) => {
    // Context navigator dili de-DE olmasına rağmen kaydedilmiş tercih (tr)
    // önceliklidir — switcher ile TR seçen kullanıcı /de'ye bounce olmamalı.
    await page.addInitScript(() => {
      try {
        localStorage.setItem("mb_locale_pref", "tr");
      } catch {
        /* ignore */
      }
    });
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(800);
    expect(page.url()).toMatch(/\/tr(?:\/|$|\?)/);
  });
});

test.describe("AutoLocaleRedirect — desteklenmeyen dil", () => {
  // fr-FR SUPPORTED_LOCALES dışında — localeFromLanguages null döner → yönlendirme yok.
  test.use({ locale: "fr-FR" });

  test("fr-FR context: /tr'de kalınır (desteklenmeyen dil → yönlendirme yok)", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(800);
    expect(page.url()).toMatch(/\/tr(?:\/|$|\?)/);
  });
});
