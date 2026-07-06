/**
 * 49.4 — Genel duman testi (smoke suite)
 *
 * Her test, belirli bir sayfa/akışın temel çalışırlığını kanıtlar.
 * Kırmızı bir test → ilgili PLAN kutusu kapatılamaz.
 *
 * TEST_TARGET=preview  → tüm testler + preview-only blok
 * TEST_TARGET=real     → preview-only blok atlanır
 */

import { test, expect } from "@playwright/test";

test.describe("Smoke — Ana sayfa", () => {
  test("/tr yüklenir, H1 var, 4xx yok", async ({ page }) => {
    const res = await page.goto("/tr", { waitUntil: "domcontentloaded" });
    expect(res?.status() ?? 200).toBeLessThan(400);

    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
  });

  test("/ → bir dil önekine yönlendirir", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const url = page.url();
    const hasLocale = ["/tr", "/en", "/de", "/ru", "/uk"].some((l) => url.includes(l));
    expect(hasLocale, `Beklenen: URL'de dil öneki; alınan: ${url}`).toBe(true);
  });
});

test.describe("Smoke — Koleksiyon", () => {
  test("/tr ana sayfa (koleksiyon) yüklenir", async ({ page }) => {
    const res = await page.goto("/tr", { waitUntil: "domcontentloaded" });
    expect(res?.status() ?? 200).toBeLessThan(400);
  });
});

test.describe("Smoke — Hero görsel (B14)", () => {
  test("Ana sayfada en az bir img etiketi görünür", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "networkidle" });
    const imgs = page.locator("img");
    const count = await imgs.count();
    expect(count, "Sayfada hiç img etiketi yok").toBeGreaterThan(0);
  });
});

// NOT (2026-07-05): "Preview admin paneli (B6)" test bloğu kaldırıldı — admin
// panel + rol mekanizması Faz 8'de (2026-06-15) komple silindi; /admin rotası
// artık yok. Bu iki test o tarihten beri yapısal olarak kırmızıydı (bayat spec).
