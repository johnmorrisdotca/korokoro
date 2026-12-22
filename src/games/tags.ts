const TAG_DEFINITIONS = [
  {
    id: "scorecard",
    en: "Scorecard",
    ja: "得点表",
    fr: "Feuille de score",
    reading: "とくてんひょう",
    search: {
      en: ["score card", "score sheet", "roll-and-write", "roll and write"],
      ja: ["点数表", "てんすうひょう", "紙ペンゲーム"],
      fr: ["fiche de score", "jeu de dés à cocher"],
    },
  },
  {
    id: "push-your-luck",
    en: "Push your luck",
    ja: "続けるかやめるか",
    fr: "Stop ou encore",
    reading: "つづけるかやめるか",
    search: {
      en: ["press your luck", "risk the turn's points"],
      ja: ["得点を失うかも", "もう一度振るか"],
      fr: ["tenter sa chance", "risquer ses points"],
    },
  },
  {
    id: "matching-dice",
    en: "Matching dice",
    ja: "出目の組み合わせ",
    fr: "Dés identiques",
    reading: "でめのくみあわせ",
    search: {
      en: ["same face", "of a kind", "matching faces"],
      ja: ["同じ出目", "おなじでめ", "出目をそろえる"],
      fr: ["faces identiques", "même valeur"],
    },
  },
  {
    id: "dice-poker",
    en: "Dice poker",
    ja: "ダイスポーカー",
    fr: "Poker aux dés",
    reading: "だいすぽーかー",
    parent: "matching-dice",
    search: {
      en: ["poker dice", "poker hands", "full house"],
      ja: ["ポーカーダイス", "ポーカーの役", "フルハウス"],
      fr: ["poker de dés", "mains de poker"],
    },
  },
  {
    id: "sequence",
    en: "Sequence",
    ja: "出目の並び",
    fr: "Suite",
    reading: "でめのならび",
    search: {
      en: ["sequences", "ordered dice"],
      ja: ["決まった順番", "きまったじゅんばん"],
      fr: ["suites", "ordre des dés"],
    },
  },
  {
    id: "high-roll",
    en: "High roll",
    ja: "大きい出目",
    fr: "Résultat élevé",
    reading: "おおきいでめ",
    search: {
      en: ["high rolls", "highest die"],
      ja: ["一番大きい出目", "最大の出目"],
      fr: ["lancer élevé", "dé le plus haut"],
    },
  },
  {
    id: "low-roll",
    en: "Low roll",
    ja: "小さい出目",
    fr: "Résultat bas",
    reading: "ちいさいでめ",
    search: {
      en: ["low rolls", "lowest die"],
      ja: ["一番小さい出目", "低い出目"],
      fr: ["lancer bas", "dé le plus bas"],
    },
  },
  {
    id: "parity",
    en: "Parity",
    ja: "偶数か奇数か",
    fr: "Pair ou impair",
    reading: "ぐうすうかきすうか",
    parent: "roll-total",
    search: {
      en: ["even or odd", "odd or even"],
      ja: ["偶数と奇数", "丁か半か"],
      fr: ["parité", "pair impair"],
    },
  },
  {
    id: "target-sum",
    en: "Target sum",
    ja: "合計の目標",
    fr: "Total cible",
    reading: "ごうけいのもくひょう",
    parent: "roll-total",
    search: {
      en: ["target total", "reach a total"],
      ja: ["目標の合計", "もくひょうのごうけい"],
      fr: ["somme cible", "total à atteindre"],
    },
  },
  {
    id: "pairs",
    en: "Pairs",
    ja: "ゾロ目",
    fr: "Doubles",
    reading: "ぞろめ",
    parent: "matching-dice",
    search: { en: ["pair", "doubles", "two of a kind"], ja: ["ぞろ目", "ペア"], fr: ["double", "paires de dés"] },
  },
  {
    id: "bluffing",
    en: "Bluffing",
    ja: "はったり",
    fr: "Bluff",
    reading: "はったり",
    search: { en: ["bluff", "hidden dice"], ja: ["ブラフ", "だまし合い"], fr: ["bluffer", "dés cachés"] },
  },
  {
    id: "roll-and-keep",
    en: "Roll and keep",
    ja: "ダイスを選んで残す",
    fr: "Lancer et garder",
    reading: "だいすをえらんでのこす",
    search: {
      en: ["keep dice", "hold dice", "keep and roll"],
      ja: ["ダイスを取っておく", "出目を選ぶ"],
      fr: ["garder des dés", "conserver des dés"],
    },
  },
  {
    id: "reroll",
    en: "Reroll",
    ja: "振り直し",
    fr: "Relance",
    reading: "ふりなおし",
    search: {
      en: ["re-roll", "roll again"],
      ja: ["振りなおし", "もう一度振る"],
      fr: ["relancer", "rejouer les dés"],
    },
  },
  {
    id: "move-by-roll",
    en: "Move by roll",
    ja: "出目でコマを進める",
    fr: "Déplacement au dé",
    reading: "でめでこまをすすめる",
    search: {
      en: ["roll and move", "roll-and-move"],
      ja: ["コマを動かす", "出目で進む"],
      fr: ["avancer au dé", "bouger un pion"],
    },
  },
  {
    id: "roll-total",
    en: "Roll total",
    ja: "出目の合計",
    fr: "Total du lancer",
    reading: "でめのごうけい",
    search: {
      en: ["sum of dice", "add dice"],
      ja: ["出目を足す", "でめをたす"],
      fr: ["somme des dés", "additionner les dés"],
    },
  },
  {
    id: "count-successes",
    en: "Count successes",
    ja: "成功したダイスを数える",
    fr: "Décompte des réussites",
    reading: "せいこうしただいすをかぞえる",
    search: {
      en: ["success counting", "count hits"],
      ja: ["成功数", "せいこうすう"],
      fr: ["compter les réussites", "compter les succès"],
    },
  },
  {
    id: "random-choice",
    en: "Random choice",
    ja: "偶然にまかせて選ぶ",
    fr: "Choix au hasard",
    reading: "ぐうぜんにまかせてえらぶ",
    search: {
      en: ["random selection", "pick at random"],
      ja: ["ランダムに選ぶ", "くじ引き"],
      fr: ["tirage au sort", "choix aléatoire"],
    },
  },
] as const satisfies readonly {
  id: string;
  en: string;
  ja: string;
  fr: string;
  reading: string;
  parent?: string;
  search: Record<"en" | "ja" | "fr", readonly string[]>;
}[];

type TagId = (typeof TAG_DEFINITIONS)[number]["id"];

/** A kind of game or roll, with English, Japanese and French names.
 *
 * @example
 * ```ts
 * import { type PresetTag, TAGS } from "@johnmorrisdotca/korokoro";
 * const tag: PresetTag | undefined = TAGS.find(({ id }) => id === "pairs");
 * console.log(tag?.en, tag?.parent);
 * ```
 */
export type PresetTag = {
  readonly id: TagId;
  readonly en: string;
  readonly ja: string;
  readonly fr: string;
  /** The Japanese name in hiragana. */
  readonly reading: string;
  /** The id of the broader tag, when there is one. */
  readonly parent?: TagId;
};

/** The tags used by the game presets.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/korokoro";
 * console.log(TAGS.find(({ id }) => id === "scorecard")?.en);
 * ```
 */
export const TAGS: readonly PresetTag[] = TAG_DEFINITIONS.map(({ search: _search, ...tag }) => tag);

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

/** Include each broader tag once, with the ids in alphabetical order. */
export function expandTags(...tags: TagId[]): readonly TagId[] {
  const expanded = new Set<TagId>();
  for (const tag of tags) {
    for (let id: TagId | undefined = tag; id !== undefined && !expanded.has(id); id = parents.get(id)) {
      expanded.add(id);
    }
  }
  return [...expanded].sort();
}

/** Search spellings keyed by tag id. */
export const TAG_SEARCH_TERMS = new Map(TAG_DEFINITIONS.map(({ id, search }) => [id, search]));
