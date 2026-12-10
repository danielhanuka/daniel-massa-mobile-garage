import { defineConfig, devices } from "@playwright/test";

/*
 * E2E runs against a production build (`next build && next start`), so the
 * DEV-ONLY placeholder phone is OFF here: contact links are hidden until
 * site.json has a real number. *.unit.spec.ts files run in Node, no browser.
 *
 * Chromium is pre-installed (PLAYWRIGHT_BROWSERS_PATH); keep @playwright/test
 * pinned to the installed browser build — do not run `playwright install`.
 */
const PORT = Number(process.env.PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    locale: "he-IL",
    trace: "off",
  },
  projects: [
    {
      name: "unit",
      testMatch: /.*\.unit\.spec\.ts$/,
    },
    {
      name: "mobile-375",
      testIgnore: /.*\.unit\.spec\.ts$/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 375, height: 812 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: "desktop",
      testIgnore: /.*\.unit\.spec\.ts$/,
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
