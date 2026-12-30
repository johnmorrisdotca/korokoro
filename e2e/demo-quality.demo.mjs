import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { open, roll, type } from "../tray/tray.mjs";

const views = [
  { name: "tray", url: (lang) => `/?lang=${lang}&seed=visual&help=off`, ready: '[data-testid="kk-tray"]' },
  { name: "builder", url: (lang) => `/builder.html?lang=${lang}`, ready: 'html[data-ready="true"] #bld-stage' },
  {
    name: "documentation",
    url: (lang) => `/korokoro/docs/${lang === "ja" ? "ja/" : ""}index.html`,
    ready: "main h1",
  },
  {
    name: "tray embed",
    url: (lang) => `/embed/?lang=${lang}&seed=visual&sound=off`,
    ready: "korokoro-roller .kk-root",
  },
  {
    name: "single die",
    url: (lang) => `/embed/die/?lang=${lang}&sides=20&face=7&sound=off`,
    ready: "korokoro-die .kk-die",
  },
  { name: "plain output", url: (lang) => `/api/?roll=2d6&seed=visual&lang=${lang}`, ready: '[data-code="0"]' },
];

for (const { name, url, ready } of views) {
  for (const [lang, colorScheme] of [
    ["en", "light"],
    ["ja", "light"],
    ["en", "dark"],
  ]) {
    test(`${name} meets automated accessibility checks in ${lang} (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      const errors = await open(page, url(lang));
      await expect(page.locator(ready)).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
      // Scan each document on its own, including the embedded views listed above.
      const { violations } = await new AxeBuilder({ page })
        .options({ iframes: false })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(errors).toEqual([]);
      expect(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${id}: ${node.target.join(" → ")}`))).toEqual(
        [],
      );
    });
  }
}

test.describe("visual regressions", () => {
  test.use({ colorScheme: "light", timezoneId: "UTC" });
  test.skip(
    ({ browserName }) => process.platform !== "linux" || process.arch !== "x64" || browserName !== "chromium",
    "x64 Linux Chromium baselines",
  );

  for (const { name, url, ready } of views.slice(0, 3)) {
    test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desk", "desktop baselines");
      await page.clock.setFixedTime(new Date("2026-01-01T12:00:00Z"));
      const errors = await open(page, url("en"));
      await expect(page.locator(ready)).toBeVisible();
      if (name === "tray") {
        await type(page, "2d20kh1+5");
        await roll(page);
        await expect(page.getByTestId("kk-total")).toContainText("2d20kh1+5");
      } else if (name === "builder") {
        await page.getByRole("button", { name: "One die" }).click();
        await expect(page.getByTestId("bld-embed").locator('[part="code"]')).toContainText("korokoro-die");
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.mouse.move(0, 0);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      expect(errors).toEqual([]);
      await expect(page).toHaveScreenshot(`${name}.png`);
    });
  }
});
