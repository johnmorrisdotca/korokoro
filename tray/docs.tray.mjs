// Published documentation addresses retain their jobs while the shared site supplies translated guides and search.
import { expect, test } from "@playwright/test";
import { open, roll } from "./tray.mjs";

test("the documentation home has guides, reference and a link to the native dice demo", async ({ page }) => {
  await open(page, "/korokoro/docs/index.html");
  await expect(page.locator("h1")).toContainText("Dice roller with notation and exact odds");
  await expect(page.locator('main a[href*="getting-started.html"]').first()).toBeVisible();
  await expect(page.locator('a[href*="api/main/index.html"]').first()).toBeAttached();
});

test("the published notation guide leads to its translated recipe and live tray", async ({ page }) => {
  await open(page, "/korokoro/docs/guide/notation.html");
  await expect(page.locator("h1")).toHaveText("Roll with notation");
  await page.locator("main").getByRole("link", { name: "Embed a tray", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Embed a tray");
  const link = page.getByRole("link", { name: "Try the live tray" });
  await expect(link).toHaveAttribute("href", /embed\/\?notation=2d6/);
  // The same native tray can be rolled locally; the documentation points to its published frame.
  await open(page);
  await roll(page);
  await expect(page.locator('[data-testid="kk-result"]').first()).not.toHaveText("");
});

test("Japanese documentation is translated and the old API address reaches the new reference", async ({ page }) => {
  await open(page, "/korokoro/docs/ja/guides/getting-started.html");
  await expect(page.locator("h1")).toHaveText("使い始める");
  await expect(page.locator("main")).not.toContainText("準備中");
  await open(page, "/korokoro/docs/reference/functions/roll.html");
  await expect(page.locator("h1")).toContainText("roll");
});

test("How to play explains the tray in both languages, and its notation link follows the language", async ({
  page,
}) => {
  const facts = page.locator("#how .fam-facts dd");
  const notation = page.locator('#how [data-say="howNotation"]');
  await open(page, "?lang=en#how");
  await expect(facts).toHaveText(Array(6).fill(/[a-z]/));
  await expect(notation).toHaveAttribute("href", "docs/guides/roll-with-notation.html");
  await expect(page.locator("footer")).toContainText("Kenney");
  await page.goto("/?lang=ja#how");
  await page.reload();
  await expect(facts).toHaveText(Array(6).fill(/[ぁ-ん]/));
  await expect(notation).toHaveAttribute("href", "docs/ja/guides/roll-with-notation.html");
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator('[data-testid="kk-tray"]')).toBeVisible();
});
