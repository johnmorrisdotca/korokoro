// @vitest-environment jsdom

import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DIE_TAG, KorokoroDie, KorokoroRoller, ROLLER_TAG } from "./element-define.ts";

afterEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
});

describe("the registered dice elements", () => {
  it("speaks French for lang fr and for a page in French", () => {
    const tray = document.createElement(ROLLER_TAG) as KorokoroRoller;
    tray.options = { animationMs: 0, storage: null, sound: false };
    tray.lang = "fr";
    document.body.append(tray);
    expect(screen.getByRole("textbox", { name: "Notation des dés" })).toBeDefined();
    tray.lang = "fr-CA";
    expect(screen.getByRole("textbox", { name: "Notation des dés" })).toBeDefined();
    tray.removeAttribute("lang");
    expect(screen.getByRole("textbox", { name: "Dice notation" })).toBeDefined();
  });

  it("updates tray notation and language in place and emits the same roll it keeps", async () => {
    const user = userEvent.setup();
    const tray = document.createElement(ROLLER_TAG) as KorokoroRoller;
    expect(tray).toBeInstanceOf(KorokoroRoller);
    tray.options = { animationMs: 0, storage: null, sound: false };
    tray.seed = "table";
    tray.notation = "1d6";
    tray.lang = "ja";
    const onRoll = vi.fn();
    tray.addEventListener("korokoro-roll", onRoll);
    document.body.append(tray);

    expect(screen.getByRole("textbox", { name: "ダイス表記" })).toHaveProperty("value", "1d6");
    tray.notation = "2d6+3";
    tray.removeAttribute("lang");
    expect(screen.getByRole("textbox", { name: "Dice notation" })).toHaveProperty("value", "2d6+3");
    await user.click(screen.getByRole("button", { name: "Roll 2d6+3" }));
    expect(tray.history).toMatchObject([{ faces: [1, 2], total: 6, seed: "table" }]);
    expect(onRoll).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail: tray.history[0] }));
    expect(localStorage.getItem("korokoro.history")).toBeNull();

    tray.remove();
    expect(tray.history).toEqual([]);
    expect(screen.queryByRole("button", { name: "Roll 2d6+3" })).toBeNull();
  });

  it("keeps a fixed die readable and starts throwing when enabled", async () => {
    const user = userEvent.setup();
    const die = document.createElement(DIE_TAG) as KorokoroDie;
    expect(die).toBeInstanceOf(KorokoroDie);
    die.options = { animationMs: 0 };
    die.sides = 6;
    die.face = 4;
    die.rollable = false;
    die.seed = "table";
    const onRoll = vi.fn();
    die.addEventListener("korokoro-die-roll", onRoll);
    document.body.append(die);

    expect(screen.getByRole("img", { name: /d6.*4/ })).toBeDefined();
    die.roll();
    expect(onRoll).not.toHaveBeenCalled();
    expect(die.face).toBe(4);
    die.face = 5;
    expect(screen.getByRole("img", { name: /d6.*5/ })).toBeDefined();
    die.rollable = true;
    await user.click(screen.getByRole("button", { name: /d6.*5/ }));
    expect(die.face).toBe(1);
    expect(onRoll).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail: 1 }));
  });
});
