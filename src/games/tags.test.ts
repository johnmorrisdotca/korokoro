// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { findPresets, getPreset, PRESETS, presetFacets, runCli, STRINGS, TAGS } from "../index.ts";
import { gamesPanel } from "../ui/games.ts";
import { TAG_SEARCH_TERMS } from "./tags.ts";

describe("preset tags", () => {
  it("have unique ids, translated names, readings and search words", () => {
    const tags = new Map(TAGS.map((tag) => [tag.id, tag]));
    expect(tags.size).toBe(TAGS.length);
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      const terms = TAG_SEARCH_TERMS.get(tag.id);
      for (const language of ["en", "ja", "fr"] as const) {
        expect(tag[language].trim(), tag.id).not.toBe("");
        const words = terms?.[language] ?? [];
        expect(words.length, tag.id).toBeGreaterThan(0);
        expect(words.every((word) => word.trim() !== ""), tag.id).toBe(true);
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = tags.get(parent)?.parent) {
        expect(tags.has(parent), tag.id).toBe(true);
        expect(seen.has(parent), tag.id).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("cover every preset and include each broader kind once", () => {
    const tags = new Map(TAGS.map((tag) => [tag.id, tag]));
    const used = new Set();
    for (const preset of PRESETS) {
      expect(preset.tags.length, preset.id).toBeGreaterThan(0);
      expect(preset.tags, preset.id).toEqual([...new Set(preset.tags)].sort());
      for (const id of preset.tags) {
        used.add(id);
        expect(tags.has(id), preset.id).toBe(true);
        const parent = tags.get(id)?.parent;
        if (parent !== undefined) expect(preset.tags, preset.id).toContain(parent);
      }
    }
    expect(used).toEqual(new Set(tags.keys()));
  });

  it("finds every tag by id, label, reading and search spelling", () => {
    for (const { id, en, ja, fr, reading } of TAGS) {
      const terms = TAG_SEARCH_TERMS.get(id);
      const tagged = PRESETS.filter((preset) => preset.tags.includes(id));
      for (const term of [id, en, ja, fr, reading, ...Object.values(terms ?? {}).flat()]) {
        const found = findPresets(term);
        for (const preset of tagged) expect(found, term).toContain(preset);
      }
    }
  });

  it("finds games by kind while ranking an exact game name first", () => {
    expect(findPresets("Push your luck").map(({ id }) => id)).toEqual(["farkle", "pig"]);
    expect(findPresets("roll-and-write").map(({ id }) => id)).toEqual(["yahtzee"]);
    for (const query of ["出目の組み合わせ", "でめのくみあわせ", "faces identiques"])
      expect(findPresets(query)).toContain(getPreset("chinchirorin"));
    const poker = findPresets("poker dice");
    expect(poker[0]?.id).toBe("poker-dice");
    expect(poker).toContain(getPreset("yahtzee"));
    expect(findPresets("yahtzee scorecard")).toEqual([getPreset("yahtzee")]);
    expect(findPresets("  ")).toEqual(PRESETS);
    expect(findPresets("flarblequonk")).toEqual([]);
    expect(getPreset("scorecard")).toBeUndefined();
  });

  it("combines shelf, text and any selected tag and counts distinct matches", () => {
    const dice = { family: "dice", tag: ["dice-poker", "scorecard"] } as const;
    expect(findPresets("", dice).map(({ id }) => id)).toEqual(["yahtzee", "poker-dice"]);
    expect(findPresets("five dice", dice).map(({ id }) => id)).toEqual(["yahtzee", "poker-dice"]);
    expect(findPresets("", { tag: [] })).toEqual([]);
    const { tags } = presetFacets("yahtzee", dice);
    expect(tags).toMatchObject({ "matching-dice": 1, "dice-poker": 1, scorecard: 1, bluffing: 0 });
    const totals = presetFacets().tags;
    for (const { id } of TAGS) {
      expect(totals[id]).toBe(findPresets("", { tag: id }).length);
      expect(totals[id]).toBeGreaterThan(0);
    }
  });

  it("finds tags in the tray's Games search", () => {
    const panel = gamesPanel({ open: true, search: "" }, null, "fr", STRINGS.fr, () => {}, () => {});
    const search = panel.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.value = "stop ou encore";
    search.dispatchEvent(new Event("input"));
    const visible = panel.querySelectorAll<HTMLButtonElement>('[data-testid="kk-game"]:not([hidden])');
    expect([...visible].map((button) => button.dataset.value)).toEqual(["farkle", "pig"]);
  });

  it("ships the catalogue's tags in the command-line JSON", () => {
    const result = runCli(["--games", "--json"]);
    expect(result.code).toBe(0);
    expect(JSON.parse(result.out).games.map(({ id, tags }: { id: string; tags: string[] }) => ({ id, tags }))).toEqual(
      PRESETS.map(({ id, tags }) => ({ id, tags })),
    );
  });
});
