// The tray's own tests: a real browser, real taps. `pnpm test:tray` builds the demo and runs them.
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
// A virtual origin fulfilled from site/ by the tests. It never starts a server.
const port = Number(process.env.KOROKORO_TEST_PORT ?? 8701);
if (!Number.isInteger(port) || port < 8700 || port > 8724) {
  throw new Error("KOROKORO_TEST_PORT must be an integer from 8700 to 8724");
}

export default defineConfig({
  testDir: ".",
  globalSetup: "./scripts/docs-compat.mjs",
  testMatch: ["tray/*.tray.mjs", "e2e/*.demo.mjs"],
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  snapshotPathTemplate: "{testDir}/e2e/__screenshots__/{projectName}/{arg}{ext}",
  expect: { toHaveScreenshot: { animations: "disabled", caret: "hide" } },
  use: { baseURL: `http://korokoro.test:${port}`, reducedMotion: "reduce", locale: "en-US" },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
