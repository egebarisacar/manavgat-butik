import { defineConfig, devices } from "@playwright/test";

// D3: TEST_TARGET='preview' → port 3100 önizleme; 'real' → port 3000 gerçek
const TARGET = process.env.TEST_TARGET ?? "preview";
const BASE =
  TARGET === "real"
    ? (process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000")
    : (process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3100");

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "tests/results.json" }]],
  use: {
    baseURL: BASE,
    headless: true,
    screenshot: "only-on-failure",
    video: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
