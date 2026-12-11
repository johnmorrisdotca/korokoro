// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { loadHistory, loadSets } from "./index.ts";
import { DiceRoller } from "./react.tsx";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("DiceRoller in React", () => {
  it("follows notation and callback changes without remounting the tray", async () => {
    const user = userEvent.setup();
    const first = vi.fn();
    const second = vi.fn();
    const options = { animationMs: 0, query: "?seed=table", sound: false, storage: null };
    const { rerender, unmount } = render(<DiceRoller {...options} notation="1d6" onRoll={first} />);

    const tray = screen.getByRole("button", { name: "Roll 1d6" });
    await user.click(tray);
    expect(first).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ faces: [1], total: 1, seed: "table" }));

    rerender(<DiceRoller {...options} notation="2d6+3" onRoll={second} />);
    expect(screen.getByRole("button", { name: "Roll 2d6+3" })).toBe(tray);
    await user.click(tray);
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ faces: [2, 1], total: 6, seed: "table" }));

    unmount();
    await user.keyboard(" ");
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("announces invalid notation, then saves and clears history after confirmation", async () => {
    const user = userEvent.setup();
    const options = { animationMs: 0, query: "?seed=table", sound: false, storageKey: "react-history" };
    const { unmount } = render(<DiceRoller {...options} notation="2d6" />);
    expect(screen.getByText(/^No rolls yet/)).toBeDefined();

    const notation = screen.getByRole("textbox", { name: "Dice notation" });
    await user.clear(notation);
    await user.type(notation, "not dice{Enter}");
    expect(notation.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getAllByRole("alert").map((alert) => alert.textContent)).toContainEqual(
      expect.stringMatching(/^Not dice notation/),
    );
    expect(loadHistory(localStorage, options.storageKey)).toEqual([]);

    await user.clear(notation);
    await user.type(notation, "2d6+3{Enter}");
    expect(screen.getByRole("textbox", { name: "Dice notation" }).getAttribute("aria-invalid")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Roll 2d6+3" }));
    expect(loadHistory(localStorage, options.storageKey)).toMatchObject([{ faces: [1, 2], total: 6 }]);
    unmount();

    render(<DiceRoller {...options} />);
    expect(screen.getByRole("tab", { name: "History (1)" })).toBeDefined();
    await user.click(screen.getByRole("button", { name: "Clear history" }));
    expect(loadHistory(localStorage, options.storageKey)).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Clear all 1 rolls?" }));
    expect(localStorage.getItem(options.storageKey)).toBeNull();
    expect(screen.getByText(/^No rolls yet/)).toBeDefined();
  });

  it("loads a named set after remounting and removes its stored record when deleted", async () => {
    const user = userEvent.setup();
    const options = { sound: false, storageKey: "react-sets" };
    const { unmount } = render(<DiceRoller {...options} notation="1d8+3" />);
    await user.click(screen.getByText(/^More:/, { selector: "summary" }));
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(loadSets(localStorage, "react-sets.sets")).toEqual([]);

    await user.type(screen.getByRole("textbox", { name: "A name for this roll" }), "Longsword{Enter}");
    expect(loadSets(localStorage, "react-sets.sets")).toEqual([{ name: "Longsword", notation: "1d8+3" }]);
    unmount();

    render(<DiceRoller {...options} notation="2d6" />);
    await user.click(screen.getByText(/^More:/, { selector: "summary" }));
    await user.click(screen.getByRole("button", { name: "Use Longsword: 1d8+3" }));
    expect(screen.getByRole("textbox", { name: "Dice notation" })).toHaveProperty("value", "1d8+3");
    await user.click(screen.getByRole("button", { name: "Delete Longsword" }));
    expect(localStorage.getItem("react-sets.sets")).toBeNull();
  });

  it("updates exact odds as a player edits the target without moving focus", async () => {
    const user = userEvent.setup();
    render(<DiceRoller notation="2d20kh1+5" sound={false} storage={null} />);
    await user.click(screen.getByRole("tab", { name: "Odds" }));
    const target = screen.getByRole("spinbutton", { name: "Need at least" });

    await user.clear(target);
    await user.type(target, "15");
    expect(screen.getByTestId("kk-chance").textContent).toBe("80%");
    expect(document.activeElement).toBe(target);

    await user.clear(target);
    await user.type(target, "26");
    expect(screen.getByTestId("kk-chance").textContent).toBe("0%");
  });
});
