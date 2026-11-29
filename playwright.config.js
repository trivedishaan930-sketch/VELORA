import { readFileSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const siteConfig = JSON.parse(readFileSync(new URL("./site.config.json", import.meta.url), "utf8"));
const baseURL = process.env.VELORA_BASE_URL || process.env.SITE_ORIGIN || siteConfig.siteOrigin;
const localPreview = baseURL === "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/*.spec.js",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 45000,
  expect: { timeout: 10000 },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }]
  ],
  outputDir: "test-results",
  ...(localPreview ? {
    webServer: {
      command: "npm run build && python3 -m http.server 4173 --bind 127.0.0.1 --directory dist",
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 30000
    }
  } : {}),
  use: {
    baseURL,
    browserName: "chromium",
    headless: true,
    serviceWorkers: "allow",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "desktop-chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }
    },
    {
      name: "mobile-chromium-390",
      use: {
        browserName: "chromium",
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true
      }
    },
    {
      name: "mobile-chromium-360",
      use: {
        browserName: "chromium",
        viewport: { width: 360, height: 800 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true
      }
    }
  ]
});
