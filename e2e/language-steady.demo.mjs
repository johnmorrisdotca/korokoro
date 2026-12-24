// Switching English and Japanese moves nothing that matters: at a fixed window, the tray keeps its place and its size
// and the choice of dice stays at the same height, there and back.
import { expect, test } from "@playwright/test";

import { speak } from "../tray/header.mjs";
import { open } from "../tray/tray.mjs";

const places = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const box = (selector) => document.querySelector(selector).getBoundingClientRect();
    const { x, y, width, height } = box('#roller [data-testid="kk-tray"]');
    return [x, y + scrollY, width, height, box('#roller [data-testid="kk-sides"]').y + scrollY].map(Math.round);
  });

for (const width of [390, 828, 1280])
  test(`at ${width} pixels the language moves neither the tray nor the dice to choose`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width, height: 900 });
    const errors = await open(page, "/?lang=en&seed=steady&help=off");
    const english = await places(page);
    await speak(page, "ja");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    const japanese = await places(page);
    await speak(page, "en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    for (const other of [japanese, await places(page)])
      for (const [at, value] of other.entries()) expect(Math.abs(value - english[at])).toBeLessThanOrEqual(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
