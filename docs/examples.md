# More examples / そのほかの例

More whole recipes; the ones in TypeScript are run against the built package with the README's (`pnpm test:readme`). Back to the [README](../README.md#examples--例).

そのほかの完全な例です。TypeScript の例は、README の例といっしょに、ビルドしたパッケージに対して実行します（`pnpm test:readme`）。[README](../README.md#examples--例) に戻る。

## Six ability scores in one go / 能力値6個をまとめて振る

`4d6dl1` is four d6 with the lowest dropped, and `rollMany` throws it six times from one generator, so a seed replays the whole lot.

`4d6dl1` は d6 を4個振って最小の1個を除外します。`rollMany` はそれを一つの乱数源から6回振るので、シードですべてを再現できます。

```ts
import { parseNotation, rollMany, seededSource } from "@johnmorrisdotca/korokoro";

const scores = rollMany(parseNotation("4d6dl1")!, 6, seededSource("table"));
console.log(scores.rolls.map((one) => one.total), "sum", scores.sum, "highest", scores.highest, "lowest", scores.lowest);
```

```text
[ 8, 12, 11, 9, 13, 12 ] sum 65 highest 13 lowest 8
```

## A dice pool, counted / ダイスプールの成功数を数える

`6d10>=8f=1` counts how many of six d10 show 8 or more, and each 1 takes a success away. The odds of three successes or more are exact.

`6d10>=8f=1` は、6個の d10 のうち8以上の目を数え、1の目は成功を一つ減らします。成功が3以上になる確率は正確な値です。

```ts
import { chanceAtLeast, expectedTotal, parseNotation, roll, seededSource } from "@johnmorrisdotca/korokoro";

const pool = parseNotation("6d10>=8f=1")!;
const thrown = roll(pool, seededSource("pool"));
console.log(thrown.faces, "->", thrown.total, "successes");
console.log("three or more:", chanceAtLeast(pool, 3).toFixed(4), "| expected:", expectedTotal(pool).toFixed(1));
```

```text
[ 6, 9, 8, 9, 1, 8 ] -> 3 successes
three or more: 0.1859 | expected: 1.2
```

## What the notation refuses, and why / ダイス表記が受け付けないものと理由

A bad roll is `null` from `parseNotation`, and `checkNotation` names the part that was refused, so a form can say so.

受け付けられないロールは `parseNotation` で `null` になり、`checkNotation` はどの部分が受け付けられないかを返すので、入力フォームで知らせられます。

```ts
import { checkNotation } from "@johnmorrisdotca/korokoro";

for (const text of ["4d6dl1", "11d6", "2d6+"]) {
  const read = checkNotation(text);
  console.log(text.padEnd(8), read.ok ? "read" : `refused: ${read.message}`);
}
```

```text
4d6dl1   read
11d6     refused: “11”: roll 1 to 10 dice at a time
2d6+     refused: “+”: this is not dice notation
```

## Dice of your own, and loaded dice that say so / 自分だけのダイスと、イカサマと示すダイス

A die is whatever faces you write, and a die weighted to order says so everywhere it appears. `isFair` lets a site refuse anything loaded in one call; `fairnessTest` says whether a real die's counts look fair.

ダイスの面は自由に書けます。重みを付けたダイスは、表示されるすべての場所でそうと示します。`isFair` を一回呼べば、サイトはイカサマのダイスを断れます。`fairnessTest` は、実物のダイスの出目の回数が公平らしいかを調べます。

```ts
import { expectedTotal, fairnessTest, isFair, parseNotation, roll, seededSource } from "@johnmorrisdotca/korokoro";

const hits = parseNotation("3d[Hit=1,Miss=0,Miss=0]")!;
const thrown = roll(hits, seededSource("table-7"));
console.log(thrown.dice!.map((die) => die.label), "total", thrown.total, "| expected", expectedTotal(hits));

const optimist = parseNotation("d6{6:3}")!;
console.log("fair:", isFair(optimist), "| marked loaded:", roll(optimist, seededSource("x")).loaded);
console.log(fairnessTest([30, 30, 30, 30, 30, 90]).verdict);      // a real d6 thrown 240 times
```

```text
[ 'Miss', 'Hit', 'Miss' ] total 1 | expected 1
fair: false | marked loaded: true
lopsided
```

## A game's dice, read the way the game reads them / ゲームの読み方でダイスを読む

Forty-four games come with their dice and their rules for reading them, found by any name the game goes by. A game is read, not run: Korokoro throws the dice and says what the game makes of them.

44のゲームについて、使うダイスと出目の読み方が入っていて、ゲームのどの呼び名でも見つかります。出目は読みますが、ゲームを進行するわけではありません。Korokoro はダイスを振り、そのゲームでの意味を示します。

```ts
import { crapsPass, getPreset, rollPreset, seededSource } from "@johnmorrisdotca/korokoro";

const thrown = rollPreset("yahtzee", { source: seededSource("table") });
console.log(thrown.roll.faces, "-", thrown.reading.text, `(${thrown.reading.outcome})`);
console.log(getPreset("Yacht") === getPreset("yahtzee"));          // other names find it too
console.log(crapsPass(), "-> the shooter's exact chance is 244 in 495");
```

```text
[ 1, 2, 1, 5, 4 ] - Chance, for 13 (chance)
true
[ 244n, 495n ] -> the shooter's exact chance is 244 in 495
```

## Hold some dice and roll the rest / 一部をホールドして残りを振る

As in Yahtzee and Farkle: keep the sixes, throw the others again from the same source, so a seeded game replays.

Yahtzee や Farkle のように、6の目を残して、ほかのダイスを同じ乱数源で振り直します。そのため、シードを使ったゲームは再現できます。

```ts
import { parseNotation, roll, rollHeld, seededSource } from "@johnmorrisdotca/korokoro";

const dice = seededSource("yacht");
const first = roll(parseNotation("5d6")!, dice);
const second = rollHeld(first, first.faces.map((face) => face === 6), dice);   // true holds a die
console.log(first.faces, "->", second.faces);
```

```text
[ 3, 3, 6, 3, 6 ] -> [ 3, 4, 6, 1, 6 ]
```

## Dice War, played from a seed / シードでダイスウォーを遊ぶ

The one game here that is played and not only read: everybody rolls, the highest scores, a tie is war. The computers' dice come from the seed, a person's are handed in, and the game is kept as text.

出目を読むだけでなく実際に遊べる、ただ一つのゲームです。全員が振り、いちばん大きい人が点を取り、同点なら戦争です。コンピューターのダイスはシードから決まり、人のダイスは入力して渡します。ゲームはテキストで保存します。

```ts
import { diceWarOdds, encodeDiceWar, playDiceWar, startDiceWar } from "@johnmorrisdotca/korokoro";

let game = startDiceWar({ players: ["You", "Aiko", "Ben"], computers: [false, true, true], seed: "table", to: 5 })!;
game = playDiceWar(game, { faces: { "0": [4] } })!;              // you rolled a 4 at the table; the others are the seed's
console.log("scores", game.scores, "| a war in", (1 / diceWarOdds({ players: 3 }).war).toFixed(1), "throws");
console.log(encodeDiceWar(game).length > 40);
```

```text
scores [ 0, 1, 0 ] | a war in 4.2 throws
true
```

## Export a history, and share a roll / 履歴を書き出し、ロールを共有する

A history is written out as CSV for a spreadsheet, JSON that reads back in, or plain text for a chat, and any roll becomes a link that shows exactly what was thrown.

履歴は、表計算ソフト向けの CSV、読み込み直せる JSON、チャット向けの普通のテキストに書き出せます。どのロールも、何が出たかをそのまま示すリンクになります。

```ts
import { parseNotation, roll, seededSource, shareQuery, toCSV, toText } from "@johnmorrisdotca/korokoro";

const rolls = [roll(parseNotation("4d6dl1")!, seededSource("table-7"), 1759190400000)];
console.log(toText(rolls).trim());
console.log(toCSV(rolls).split("\r\n")[1]);
console.log(`https://johnmorrisdotca.github.io/korokoro/?${shareQuery(rolls[0]!)}`);
```

```text
2025-09-30T00:00:00.000Z  4d6kh3: 12  [6 4 2 (1)]
2025-09-30T00:00:00.000Z,4d6kh3,,12,6 4 2 (1),6 4 2 1,table-7,,,
https://johnmorrisdotca.github.io/korokoro/?roll=4d6kh3&faces=6%2C4%2C2%2C1&at=1759190400000&seed=table-7&v=2
```

## A look of your own / 見た目を自分好みにする

Every colour is a custom property on the tray. Pass them as `theme`, which sets them on the tray itself and so wins in light and dark alike.

色はすべてトレイのカスタムプロパティです。`theme` として渡すと、トレイ自体に設定されるので、ライトとダークのどちらでも優先されます。

```ts no-run
import { mountRoller } from "@johnmorrisdotca/korokoro";

mountRoller(document.getElementById("dice")!, { theme: { "--kk-felt": "#23405a", "--kk-felt-deep": "#162a3c", "--kk-accent": "#d4a017" } });
```
