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

const isPreview = process.env.TEST_TARGET === "preview";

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

test.describe("Smoke — Preview admin paneli (B6)", () => {
  test.skip(!isPreview, "Yalnız TEST_TARGET=preview modunda koşar");

  test("Preview: /admin doğrudan açılır, panel görünür (login yok)", async ({ page }) => {
    const res = await page.goto("/admin", { waitUntil: "domcontentloaded" });
    expect(res?.status() ?? 200).toBeLessThan(400);

    // Panel sidebar görünür olmalı (login sayfasına yönlendirilmedi)
    await expect(page.locator('[data-testid="admin-nav"]')).toBeVisible({ timeout: 6000 });
  });

  test("Preview: rol toggle ile Admin seçilince Kullanıcılar linki görünür", async ({ page }) => {
    await page.goto("/admin", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-testid="admin-nav"]')).toBeVisible({ timeout: 6000 });

    // Varsayılan owner: Kullanıcılar linki OLMAMALI
    await expect(page.locator('[data-testid="admin-users-link"]')).not.toBeVisible();

    // Admin'e geç
    await page.click('[data-testid="role-toggle-admin"]');
    await page.waitForLoadState("domcontentloaded");

    // Admin: Kullanıcılar linki GÖRÜNMELI
    await expect(page.locator('[data-testid="admin-users-link"]')).toBeVisible({ timeout: 6000 });
  });
});
