import { type Roll, type RollSpec, roll, rollMany } from "../dice.ts";
import { parseNotation } from "../notation.ts";
import { cryptoSource, type RandomSource } from "../random.ts";
import { GROUP_WORDS } from "./groupWords.data.ts";
import { PRESETS } from "./presets.data.ts";
import { type diceFor, type Outcome, patternsOf, READERS, type ReadingId, readDiceAs } from "./readings.ts";
import { type PresetTag, TAG_SEARCH_TERMS, TAGS } from "./tags.ts";
import { READING_WORDS } from "./words.ts";

export { PRESETS };

/** The shelves the games are kept on.
 *
 * @example
 * ```ts
 * import type { GameFamily } from "@johnmorrisdotca/korokoro";
 * const value: GameFamily = "dice";
 * console.log(value);
 * ```
 */
export type GameFamily = "board" | "dice" | "traditional" | "cards" | "roleplaying" | "handy";

/**
 * The dice for a game, and how the game reads them. A preset is data: a line
 * here, not code. Korokoro rolls and reads the dice; it does not run the game
 * (whose turn it is, a score sheet across rounds).
 *
 * @example
 * ```ts
 * import type { Preset } from "@johnmorrisdotca/korokoro";
 * import { getPreset } from "@johnmorrisdotca/korokoro";
 * const value: Preset = getPreset("cho-han")!;
 * console.log(value.notation);
 * ```
 */
export type Preset = {
  /** A short name for code, links and the command line: "yahtzee", "cho-han". */
  id: string;
  /** What people call the game. */
  name: string;
  /** The same in Japanese, for the tray. */
  nameJa: string;
  /** The same in French, for the tray. */
  nameFr: string;
  /** Other names it is found by: an older or public-domain name, a name in another language. */
  aliases: string[];
  family: GameFamily;
  /** Sorted tag ids, including broader kinds, on the built-in presets. */
  readonly tags?: readonly PresetTag["id"][];
  /** The dice, as notation. */
  notation: string;
  /** How a roll is read: one of the named readings. */
  reading: ReadingId;
  /** Figures a reading needs: a pool's target number, a game's main. */
  options?: Record<string, number>;
  /** Whether the total is what matters. False where the reading is the result, as in Yahtzee or chō-han. */
  total: boolean;
  /** How many rolls a turn has when dice are held between them: 3 for Yahtzee. Left out when a turn is one roll. */
  rolls?: number;
  /** False where holding a die and rolling the rest is no part of the game, as in craps or Monopoly: the tray then holds nothing. Left out where dice are held between rolls (Yahtzee, Farkle). */
  hold?: false;
  /** True where a roll is read in the light of the rolls before it: the point in craps, a turn's total in Pig. */
  runs?: true;
  /** What it is, in a line. */
  says: string;
  /** The same in Japanese. */
  saysJa: string;
  /** The same in French. */
  saysFr: string;
  /** How the dice are used in the game, in a few sentences of our own. */
  how: string;
  /** Where the rule can be read. Left out of a preset that has no rule to cite, such as a coin. */
  source?: string;
};

/** A built-in preset with its tags.
 *
 * @example
 * ```ts
 * import { getPreset, type TaggedPreset } from "@johnmorrisdotca/korokoro";
 * const preset: TaggedPreset | undefined = getPreset("yahtzee");
 * console.log(preset?.tags);
 * ```
 */
export type TaggedPreset = Preset & { readonly tags: readonly PresetTag["id"][] };

const normalizeSearch = (text: string) => text.toLowerCase().normalize("NFKD");

/** A preset's name with punctuation and spaces removed. */
const plainName = (text: string) => normalizeSearch(text).replace(/[^\p{L}\p{N}]/gu, "");

/** A preset by its id, its name or any of its other names: `getPreset("yahtzee")` and `getPreset("Yacht")` are the same game. Undefined when there is none.
 *
 * @param name - The preset or saved-set name to look up or write.
 * @returns A preset by its id, its name or any of its other names: `getPreset("yahtzee")` and `getPreset("Yacht")` are the same game. undefined when there is none.

 *
 * @example
 * ```ts
 * import { getPreset } from "@johnmorrisdotca/korokoro";
 * console.log(getPreset("Yacht")?.id, getPreset("unknown"));
 * ```
 */
export function getPreset(name: string): TaggedPreset | undefined {
  const wanted = plainName(name);
  if (wanted === "") return undefined;
  return (
    PRESETS.find((p) => plainName(p.id) === wanted || plainName(p.name) === wanted) ??
    PRESETS.find(
      (p) =>
        plainName(p.nameJa) === wanted ||
        plainName(p.nameFr) === wanted ||
        p.aliases.some((a) => plainName(a) === wanted),
    )
  );
}

/** Narrow the preset catalogue by shelf or by any of the selected tag ids.
 *
 * @example
 * ```ts
 * import { findPresets, type PresetFilter } from "@johnmorrisdotca/korokoro";
 * const filter: PresetFilter = { family: "dice", tag: ["scorecard", "push-your-luck"] };
 * console.log(findPresets("", filter).map(({ id }) => id));
 * ```
 */
export type PresetFilter = {
  family?: GameFamily;
  tag?: PresetTag["id"] | readonly PresetTag["id"][];
};

const tagSearch = new Map(
  TAGS.map(({ id, en, ja, fr, reading }) => {
    const terms = TAG_SEARCH_TERMS.get(id);
    return [id, normalizeSearch([id, en, ja, fr, reading, ...Object.values(terms ?? {}).flat()].join(" "))];
  }),
);

/** Find presets by id, name, alias, description, notation or tag in English, Japanese or French.
 *
 * @param search - Every word must match. An empty search finds every preset allowed by the filters.
 * @param filter - A shelf, a tag id or a list that matches any of its tag ids.
 * @returns Matching presets, with an exact name or id first.
 *
 * @example
 * ```ts
 * import { findPresets } from "@johnmorrisdotca/korokoro";
 * console.log(findPresets("yahtzee").map((preset) => preset.id));
 * ```
 */
export function findPresets(search: string, { family, tag }: PresetFilter = {}): TaggedPreset[] {
  const words = normalizeSearch(search).split(/\s+/).filter(Boolean);
  const selected = typeof tag === "string" ? [tag] : tag;
  const exact = getPreset(search);
  const matches: TaggedPreset[] = [];
  const tagMatches: TaggedPreset[] = [];
  for (const preset of PRESETS) {
    if (family !== undefined && preset.family !== family) continue;
    if (selected !== undefined && !selected.some((id) => preset.tags.includes(id))) continue;
    if (preset === exact) {
      matches.unshift(preset);
      continue;
    }
    const { name, nameJa, nameFr, aliases, says, saysJa, saysFr, notation, id, tags } = preset;
    const about = normalizeSearch([name, nameJa, nameFr, ...aliases, says, saysJa, saysFr, notation, id].join(" "));
    if (words.every((word) => about.includes(word))) matches.push(preset);
    else if (words.every((word) => about.includes(word) || tags.some((id) => tagSearch.get(id)?.includes(word))))
      tagMatches.push(preset);
  }
  return [...matches, ...tagMatches];
}

/** Count matching presets by tag, including broader tags and tags with zero matches.
 *
 * @param search - The same search text accepted by `findPresets`. Defaults to the whole catalogue.
 * @param filter - The same shelf and tag filters accepted by `findPresets`.
 * @returns The number of matching presets for each tag id.
 *
 * @example
 * ```ts
 * import { presetFacets } from "@johnmorrisdotca/korokoro";
 * console.log(presetFacets("roll-and-write").tags.scorecard);
 * ```
 */
export function presetFacets(search = "", filter: PresetFilter = {}): { tags: Record<PresetTag["id"], number> } {
  const tags = Object.fromEntries(TAGS.map(({ id }) => [id, 0])) as Record<PresetTag["id"], number>;
  for (const preset of findPresets(search, filter)) {
    for (const id of preset.tags) tags[id] += 1;
  }
  return { tags };
}

/** A preset's dice, as a spec.
 *
 * @param preset - The game preset whose dice and reading are used.
 * @returns A preset's dice, as a spec.

 *
 * @example
 * ```ts
 * import { presetSpec } from "@johnmorrisdotca/korokoro";
 * import { formatNotation, getPreset } from "@johnmorrisdotca/korokoro";
 * const preset = getPreset("cho-han")!;
 * console.log(formatNotation(presetSpec(preset)));
 * ```
 */
export function presetSpec(preset: Preset): RollSpec {
  return parseNotation(preset.notation) as RollSpec;
}

/** What a game makes of a roll: the outcome, and the words for it.
 *
 * @example
 * ```ts
 * import type { PresetReading } from "@johnmorrisdotca/korokoro";
 * import { getPreset, presetSpec, roll, seededSource, readPreset } from "@johnmorrisdotca/korokoro";
 * const value: PresetReading = readPreset(getPreset("cho-han")!, roll(presetSpec(getPreset("cho-han")!), seededSource("docs"), 0));
 * console.log(value.text);
 * ```
 */
export type PresetReading = Outcome & {
  /** The reading in a sentence, in English. Empty for a die that says it all itself, such as a coin. */
  text: string;
};

const fill = (template: string, values: Outcome["values"]) =>
  template.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));

/**
 * Read a roll the way a game does. `before` is the rolls made just before it
 * in the same game, oldest first, for a game that reads a roll in their
 * light: the point in craps, a turn's total in Pig. `language` is "en", "ja"
 * or "fr". The roll may be of other dice than the preset opens with (a pool made
 * larger, a bonus added): it is read all the same.
 *
 * @param preset - The game preset whose dice and reading are used.
 * @param thrown - The completed roll to read or announce.
 * @param before - Earlier rolls needed by a reading with a running result.
 * @param language - English, Japanese or French for the reading text.
 * @returns Read a roll the way a game does. `before` is the rolls made just before it in the same game, oldest first, for a game that reads a roll in their light: the point in craps, a turn's total in Pig. `language` is "en", "ja" or "fr". The roll may be of other dice than the preset opens with (a pool made larger, a bonus added): it is read all the same.

 *
 * @example
 * ```ts
 * import { readPreset } from "@johnmorrisdotca/korokoro";
 * import { getPreset, normalizeSpec, rollFrom } from "@johnmorrisdotca/korokoro";
 * const preset = getPreset("cho-han")!;
 * const spec = normalizeSpec({ count: 2, sides: 6 });
 * const sample = rollFrom(spec, [2, 5], "saved", 0, null)!;
 * console.log(readPreset(preset, sample, [], "en").text);
 * ```
 */
export function readPreset(
  preset: Preset,
  thrown: Roll,
  before: readonly Roll[] = [],
  language: "en" | "ja" | "fr" = "en",
): PresetReading {
  const outcome = readDiceAs(preset.reading, thrown, preset.runs === true ? before : [], preset.options ?? {});
  return {
    ...outcome,
    text: fill(READING_WORDS[language][`${preset.reading}.${outcome.outcome}`] ?? "", outcome.values),
  };
}

/** A game's dice thrown and read.
 *
 * @example
 * ```ts
 * import type { PresetRoll } from "@johnmorrisdotca/korokoro";
 * import { rollPreset, seededSource } from "@johnmorrisdotca/korokoro";
 * const value: PresetRoll = rollPreset("cho-han", { source: seededSource("docs"), at: 0 });
 * console.log(value.roll.total);
 * ```
 */
export type PresetRoll = {
  preset: Preset;
  /** The roll, or for a set such as ability scores, the last roll of it. */
  roll: Roll;
  /** Every roll thrown: one, or a set. */
  rolls: Roll[];
  /** What the game makes of each roll, in order. */
  readings: PresetReading[];
  /** What the game makes of the roll: of the last, for a set. */
  reading: PresetReading;
};

/**
 * Throw a game's dice and read them. `source` is the crypto generator unless
 * a seeded one is given; `before` is the rolls so far in the same game.
 * Throws a RangeError for a name that is no preset.
 *
 * @param name - The preset or saved-set name to look up or write.
 * @param options - Options for this call; omitted fields keep their documented defaults.
 * @returns Throw a game's dice and read them. `source` is the crypto generator unless a seeded one is given; `before` is the rolls so far in the same game. Throws a RangeError for a name that is no preset.

 *
 * @example
 * ```ts
 * import { rollPreset } from "@johnmorrisdotca/korokoro";
 * import { seededSource } from "@johnmorrisdotca/korokoro";
 * console.log(rollPreset("cho-han", { source: seededSource("table"), at: 0 }).reading.text);
 * ```
 */
export function rollPreset(
  name: string,
  options: { source?: RandomSource; at?: number; before?: readonly Roll[]; language?: "en" | "ja" | "fr" } = {},
): PresetRoll {
  const preset = getPreset(name);
  if (preset === undefined) throw new RangeError(`korokoro: no game is called “${name}”`);
  const spec = presetSpec(preset);
  const source = options.source ?? cryptoSource();
  const rolls =
    (spec.times ?? 1) > 1 ? rollMany(spec, spec.times, source, options.at).rolls : [roll(spec, source, options.at)];
  const readings = rolls.map((r, i) =>
    readPreset(preset, r, [...(options.before ?? []), ...rolls.slice(0, i)], options.language),
  );
  return { preset, roll: rolls.at(-1) as Roll, rolls, readings, reading: readings.at(-1) as PresetReading };
}

/** One line of a game's odds: an outcome, the words for it, and its chance as a whole-number count of the equally likely throws.
 *
 * @example
 * ```ts
 * import type { OutcomeOdds } from "@johnmorrisdotca/korokoro";
 * import { getPreset, presetOdds } from "@johnmorrisdotca/korokoro";
 * const value: OutcomeOdds = presetOdds(getPreset("cho-han")!)![0]!;
 * console.log(value.text);
 * ```
 */
export type OutcomeOdds = {
  outcome: string;
  /** The outcome in words, with its figures left as they were first seen: "Three of a kind". */
  text: string;
  /** How many of the throws come out this way. */
  ways: bigint;
  /** How many throws there are. */
  outOf: bigint;
  /** The same as a chance. */
  chance: number;
};

/**
 * The exact odds of each outcome of a game's first roll: a natural in craps,
 * each hand in chinchirorin, each result of a Risk battle. Every way the dice
 * can fall is counted, in whole numbers. `spec` is the preset's own dice
 * unless others are given (a larger pool, fewer battle dice).
 *
 * Null where there is nothing to count: a reading that is only the total,
 * whose odds `distributionOf` gives; a reading that depends on the order of
 * the dice; or dice that are rerolled or explode.
 *
 * @param preset - The game preset whose dice and reading are used.
 * @param spec - Dice counts, sides, rules and modifier; omitted fields use the documented defaults.
 * @param language - English, Japanese or French for the reading text.
 * @returns The exact odds of each outcome of a game's first roll: a natural in craps, each hand in chinchirorin, each result of a Risk battle. Every way the dice can fall is counted, in whole numbers. `spec` is the preset's own dice unless others are given (a larger pool, fewer battle dice). null where there is nothing to count: a reading that is only the total, whose odds `distributionOf` gives; a reading that depends on the order of the dice; or dice that are rerolled or explode.

 *
 * @example
 * ```ts
 * import { presetOdds } from "@johnmorrisdotca/korokoro";
 * import { getPreset } from "@johnmorrisdotca/korokoro";
 * const preset = getPreset("cho-han")!;
 * console.log(presetOdds(preset)?.map((outcome) => outcome.text));
 * ```
 */
export function presetOdds(
  preset: Preset,
  spec: RollSpec = presetSpec(preset),
  language: "en" | "ja" | "fr" = "en",
): OutcomeOdds[] | null {
  if (["sum", "scores", "faces", "d66", "counts", "shutTheBox", "percentile", "highest"].includes(preset.reading))
    return null;
  const patterns = patternsOf({ ...spec, times: undefined } as RollSpec);
  if (patterns === null) return null;
  const read = READERS[preset.reading] as (
    dice: ReturnType<typeof diceFor>,
    before: never[],
    options: Record<string, number>,
  ) => Outcome;
  const tally = new Map<string, { values: Outcome["values"]; ways: bigint }>();
  let outOf = 0n;
  for (const { dice, ways } of patterns) {
    const outcome = read(dice, [], preset.options ?? {});
    // Outcomes that differ only in a figure are one line: every total that is "the point", every face that is a triple.
    const key = GROUPED.has(`${preset.reading}.${outcome.outcome}`)
      ? outcome.outcome
      : `${outcome.outcome}|${JSON.stringify(outcome.values)}`;
    const line = tally.get(key) ?? { values: outcome.values, ways: 0n };
    line.ways += ways;
    tally.set(key, line);
    outOf += ways;
  }
  // An outcome with one line is named plainly; one with several (three successes, four successes) is named with its figures.
  const lines = [...tally].map(([key, line]) => ({ name: key.split("|")[0] as string, line }));
  return lines.map(({ name, line }) => {
    const grouped = GROUPED.has(`${preset.reading}.${name}`);
    const alone = lines.filter((l) => l.name === name).length === 1;
    const words =
      (grouped ? GROUP_WORDS[language][`${preset.reading}.${name}`] : undefined) ??
      fill(
        READING_WORDS[language][`${preset.reading}.${name}` as keyof (typeof READING_WORDS)["en"]] ?? name,
        line.values,
      );
    return {
      outcome: alone ? name : `${name}:${Object.values(line.values).join(",")}`,
      text: words,
      ways: line.ways,
      outOf,
      chance: Number(line.ways) / Number(outOf),
    };
  });
}

/** Outcomes whose odds are given as one line whatever their figures. */
const GROUPED = new Set([
  "doubles.total",
  "doubles.doubles",
  "robber.total",
  "backgammon.moves",
  "backgammon.doubles",
  "sixAgain.move",
  "craps.natural",
  "craps.craps",
  "craps.point",
  "hazard.nick",
  "hazard.out",
  "hazard.chance",
  "yahtzee.yahtzee",
  "yahtzee.four",
  "yahtzee.three",
  "yahtzee.chance",
  "farkle.scores",
  "bunco.three",
  "bunco.count",
  "pig.turn",
  "shipCaptainCrew.crew",
  "mexico.doubles",
  "mexico.number",
  "sicBo.big",
  "sicBo.small",
  "sicBo.triple",
  "choHan.cho",
  "choHan.han",
  "chinchirorin.arashi",
  "chinchirorin.point",
  "d20.natural20",
  "d20.natural1",
  "d20.total",
  "bladesPool.partial",
  "bladesPool.bad",
  "pbta.strong",
  "pbta.weak",
  "pbta.miss",
  "rollUnder.under",
  "rollUnder.critical",
  "rollUnder.fail",
  "rollUnder.fumble",
  "cowries.move",
  "cowries.grace",
]);
