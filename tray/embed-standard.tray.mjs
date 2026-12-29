import { expect, test } from "@playwright/test";
import { speak } from "./header.mjs";
import { open } from "./tray.mjs";

test("the shared builder makes both a tray and a die and shares every host format", async ({ page }) => {
  const errors = await open(page, "/builder.html?lang=en");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const tabs = panel.getByRole("tab");
  const formats = ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"];
  const names = [
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ];
  await expect(page.getByTestId("bld-makers").getByRole("button")).toHaveText(["A dice tray", "One die"]);
  await expect(page.getByTestId("bld-stage").locator("korokoro-roller")).toBeVisible();
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(18);
  await expect(page.getByTestId("opt-tray-size").getByRole("button")).toHaveText(["Small", "Medium", "Large"]);
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="note"]')).toContainText("differ from the defaults");
  await expect(panel.locator('[part="credits"]')).toContainText("Kenney");
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('button[slot="actions"]')).toHaveText(["Copy a link to these dice", "Start again"]);
  await expect(panel.getByRole("link")).toHaveText(["Open the embed page", "Read the docs"]);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?notation=2d6&/);
  await expect(code).toContainText("korokoro-roller");
  await expect(code).toContainText('storage="none"');
  await expect(code).toContainText('size="small"');
  await expect(tabs).toHaveText(names);
  for (const format of formats) {
    await panel.locator(`[data-kind="${format}"]`).click();
    const expected = format === "iframe" || format === "url" ? "/embed/?notation=2d6" : "korokoro-roller";
    await expect(code).toContainText(expected);
  }
  await page.locator('[data-maker="die"]').click();
  await expect(page.locator("#bld-stage korokoro-die .kk-die")).toBeVisible();
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(13);
  await expect(page.getByTestId("opt-size").getByRole("button")).toHaveText(["Small", "Medium", "Large"]);
  await expect(page.getByTestId("opt-sides").getByRole("button")).toHaveText([
    "2",
    "4",
    "6",
    "8",
    "10",
    "12",
    "20",
    "100",
    "F",
  ]);
  await page.locator('[data-option="sides"] [data-value="20"]').click();
  await expect(tabs).toHaveText(names);
  for (const format of formats) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(code).toContainText(format === "iframe" || format === "url" ? "/embed/die/?sides=20" : "korokoro-die");
    await expect(page).toHaveURL(new RegExp(`&show=${format}$`));
  }
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/die\/\?sides=20&/);
  await speak(page, "ja");
  await expect(page.locator("#bld-maker-says")).toContainText("ダイス1個");
  await expect(page.getByTestId("opt-size").getByRole("button")).toHaveText(["小", "中", "大"]);
  await expect(tabs.first()).toHaveText("カスタム要素");
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("ダイスの絵");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("the builder opens a large tray even after reloading its shared settings", async ({ page }) => {
  const errors = await open(page, "/builder.html?lang=en");
  const link = page.getByTestId("bld-embed").locator('[part="open"]');
  await page.getByTestId("opt-tray-size").locator('[data-value="large"]').click();
  await expect(page.getByTestId("bld-stage").locator(".kk-panels")).toBeVisible();
  await expect(link).toHaveAttribute("href", /[?&]size=large(&|$)/);
  await page.reload();
  await expect(link).toHaveAttribute("href", /[?&]size=large(&|$)/);
  await page.goto(await link.evaluate((anchor) => anchor.href));
  await expect(page.locator(".kk-root")).toHaveAttribute("data-size", "large");
  await expect(page.locator(".kk-panels")).toBeVisible();
  expect(errors).toEqual([]);
});

test("Copy code, a shared builder link and Start again follow the selected die and tab", async ({ page }) => {
  await page.addInitScript(() => {
    window.copied = [];
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text) => window.copied.push(text) },
    });
  });
  const errors = await open(page, "/builder.html?lang=en#make=die&sides=20&show=react");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('sides="20"');
  await page.getByTestId("opt-size").locator('[data-value="large"]').click();
  await expect(code).toContainText('size="large"');
  await panel.locator('[part="copy"]').click();
  await page.getByTestId("bld-link").click();
  await expect(page.getByTestId("bld-copied")).toHaveText("The link is copied.");
  const snippet = await code.textContent();
  const copied = await page.evaluate(() => window.copied);
  expect(copied).toEqual([snippet, page.url()]);
  await page.reload();
  await expect(panel.getByRole("tab", { name: "React 19" })).toHaveAttribute("aria-selected", "true");
  await expect(code).toHaveText(snippet);
  await page.getByTestId("bld-reset").click();
  await expect(code).toContainText("korokoro-die");
  await expect(code).not.toContainText("sides=");
  await expect(code).not.toContainText("size=");
  expect(errors).toEqual([]);
});

test("reflected properties update the tray and retain on-by-default boolean behaviour", async ({ page }) => {
  const errors = await open(page, "/pages/define.html");
  const state = await page.evaluate(() => {
    const element = document.querySelector("korokoro-roller");
    element.notation = "3d6+2";
    element.width = 320;
    element.theme = "dark";
    element.label = "My dice";
    element.sound = "off";
    element.hold = false;
    element.seed = "repeat";
    const first = element.hold;
    element.hold = null;
    return {
      notation: element.getAttribute("notation"),
      width: element.getAttribute("width"),
      label: element.getAttribute("aria-label"),
      theme: element.querySelector(".kk-root").dataset.theme,
      sound: element.sound,
      first,
      restored: element.hold,
    };
  });
  expect(state).toEqual({
    notation: "3d6+2",
    width: "320",
    label: "My dice",
    theme: "dark",
    sound: false,
    first: false,
    restored: true,
  });
  expect(errors).toEqual([]);
});

test("the iframe accepts canonical parameter names and writes no stored history", async ({ page }) => {
  await page.addInitScript(() => {
    window.__stored = [];
    globalThis.Storage.prototype.setItem = (key) => {
      window.__stored.push(key);
    };
  });
  const errors = await open(page, "/embed/?notation=2d6%2B3&one-pip=black&size=large&theme=dark&sound=off&seed=repeat");
  await expect(page.locator("korokoro-roller")).toHaveAttribute("notation", "2d6+3");
  await expect(page.locator("korokoro-roller")).toHaveAttribute("one-pip", "black");
  await expect(page.locator(".kk-root")).toHaveAttribute("data-theme", "dark");
  await page.getByTestId("kk-tray").click();
  await expect(page.getByTestId("kk-total")).toContainText("2d6+3");
  expect(await page.evaluate(() => window.__stored)).toEqual([]);
  expect(errors).toEqual([]);
});

test("the standalone die iframe validates attributes and honours false spellings", async ({ page }) => {
  await open(page, "/embed/die/?sides=20&face=7&width=120&rollable=off&sound=no&lang=ja&label=One%20die");
  await expect(page.locator(".kk-die")).toBeVisible();
  const state = await page.locator("korokoro-die").evaluate((element) => ({
    face: element.face,
    width: element.width,
    rollable: element.rollable,
    sound: element.sound,
    label: element.getAttribute("aria-label"),
  }));
  expect(state).toEqual({ face: 7, width: "120", rollable: false, sound: false, label: "One die" });
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= window.innerWidth &&
        document.documentElement.scrollHeight <= window.innerHeight,
    ),
  ).toBe(true);
});
