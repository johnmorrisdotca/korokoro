// @vitest-environment jsdom

import { expect, it } from "vitest";
import { gamesPanel } from "./games.ts";
import { STRINGS } from "./strings.ts";

it("finds tags in the tray's Games search", () => {
  const panel = gamesPanel(
    { open: true, search: "" },
    null,
    "fr",
    STRINGS.fr,
    () => undefined,
    () => undefined,
  );
  const search = panel.querySelector<HTMLInputElement>('input[type="search"]')!;
  search.value = "stop ou encore";
  search.dispatchEvent(new Event("input"));
  const visible = panel.querySelectorAll<HTMLButtonElement>('[data-testid="kk-game"]:not([hidden])');
  expect([...visible].map((button) => button.dataset.value)).toEqual(["farkle", "pig"]);
});
