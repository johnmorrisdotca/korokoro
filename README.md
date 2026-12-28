<p align="center"><a href="https://johnmorrisdotca.github.io/korokoro/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/thumbnail.png" alt="Korokoro: a d4, a d6, a d12 and a d20, thrown, drawn as SVG." width="1200"></picture></a></p>

<h1 align="center">Korokoro <sub>コロコロ</sub> — Dice roller with notation and exact odds</h1>

<p align="center"><strong>Fair dice for the table, with the odds of every throw.</strong><br>
Tap dice to build a roll, up to ten in any mix from a d4 to a d100, or type any dice at all. Exact probabilities, roll history and stats, in a tray that runs anywhere.</p>

<p align="center"><strong>卓で使える公平なダイスと、すべてのロールの確率です。</strong><br>
ダイスをタップしてロールを組み立てます。d4 から d100 まで自由に組み合わせて、10個まで選べます。ほかのどんなダイスも、文字で入力できます。正確な確率、ロールの履歴、統計を、どこでも動くトレイで使えます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/korokoro/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/korokoro/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/korokoro"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/korokoro?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/korokoro/docs/api/main/index.html"><img alt="90.2 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-90.2%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/korokoro#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/korokoro/"><strong>Roll some dice →</strong></a> · <a href="https://johnmorrisdotca.github.io/korokoro/docs/"><strong>Documentation</strong></a> · <a href="https://johnmorrisdotca.github.io/korokoro/docs/guides/getting-started.html">Getting started</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, with eight d6 on the green felt after twelve rolls: the page header with the language chooser, Docs and API reference links, five cloth patches and the Help switch, the dice showing 1 to 6 on white faces, their total of 30 with a luck meter, and beside them the Stats tab with the rolls, luck and streaks, the count of each face and the totals drawn against the odds" width="600">
</picture>
<br><em>The demo on a desk: eight d6 and the stats of twelve throws.</em>
<br><em>デスクトップのデモです。d6 が8個と、12回振った統計です。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: four d6 with the lowest dropped, shown faded on the felt and struck through in the sum 13, a luck meter, and under it the Japanese choice of dice, from 1 to 10 of them and from a d4 to a d12" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでの日本語表示です。端末のライトまたはダークに合わせます。</em>
</td>
</tr>
</table>

A dice roller and a dice notation parser for tabletop games, RPGs and board
games, with the exact odds of every roll.

テーブルトークRPGやボードゲーム向けのダイスローラーと、ダイス表記のパーサーです。
すべてのロールの正確な確率も分かります。

- **What is different.** The odds are exact, worked out and never simulated,
  for every notation it reads. The tray is finished: dice you tap, real dice
  sounds, history, stats and a link to any roll. And a seeded roll can be
  checked by anybody, die for die.
  <br>**ほかとの違い。** 読み取れるすべてのダイス表記について、確率はシミュレーションではなく正確に計算します。トレイは完成品で、タップするダイス、本物のダイスの音、履歴、統計、どのロールにもリンクがあります。シードを使ったロールは、だれでも1個ずつ確かめられます。
- **What it costs a project.** Nothing: no dependencies, and one import.
  <br>**プロジェクトの負担。** ありません。依存パッケージはなく、import が1つだけです。

## Roll in 30 seconds / 30秒で振る

```sh
npm install @johnmorrisdotca/korokoro    # or pnpm add, or yarn add
```

```ts
import { chanceAtLeast, parseNotation, roll } from "@johnmorrisdotca/korokoro";

const attack = parseNotation("2d20kh1+5")!;  // advantage, plus 5
roll(attack).total;                          // 6 to 25, from the crypto generator
chanceAtLeast(attack, 15);                   // 0.7975: the exact chance of 15 or more
```

And 44 games come with their dice and their rules for reading them:

44のゲームについて、使うダイスと出目の読み方も入っています。

```ts
import { crapsPass, rollPreset } from "@johnmorrisdotca/korokoro";

rollPreset("yahtzee").reading.text;        // "A full house", "Chance, for 13", …
rollPreset("チンチロリン", { language: "ja" }).reading.text;  // "シゴロ（4・5・6）", …
crapsPass();                                // [244n, 495n]: the shooter's exact chance, 244 in 495
```

And from a terminal, on Linux, macOS or Windows:

Linux、macOS、Windows のターミナルからも使えます。

```sh
npx @johnmorrisdotca/korokoro 2d20kh1+5 --seed table   # 2d20kh1+5: 24  [19 (12)]
```

Or with nothing to install, [roll some dice in the demo](https://johnmorrisdotca.github.io/korokoro/).

何もインストールせずに、[デモでダイスを振る](https://johnmorrisdotca.github.io/korokoro/)こともできます。

## Who it is for / こんな人向け

- **Roleplaying games.** A d20 with advantage (`2d20kh1+5`), ability scores
  (`4d6dl1`), a fireball's damage (`8d6`), a d20 and a d4 together
  (`1d20+1d4`). For Dungeons & Dragons, Pathfinder and anything else that
  rolls polyhedral dice.
  <br>**ロールプレイングゲーム。** アドバンテージ付きの d20（`2d20kh1+5`）、能力値（`4d6dl1`）、ファイアボールのダメージ（`8d6`）、d20 と d4 の組み合わせ（`1d20+1d4`）。Dungeons & Dragons、Pathfinder など、多面体ダイスを使うゲーム向けです。
- **Board games and dice games.** `2d6` for the table; five dice with holds
  for Yahtzee (`5d6`); six for Farkle (`6d6`); a die with your game's own
  faces (`d[Hit,Miss,Miss]`).
  <br>**ボードゲームとダイスゲーム。** 卓で使う `2d6`、Yahtzee のホールド付き5個（`5d6`）、Farkle の6個（`6d6`）、ゲーム独自の面を持つダイス（`d[Hit,Miss,Miss]`）。
- **Fun.** Tap the felt.
  <br>**気軽な楽しみ。** フェルトをタップするだけです。
- **Teaching and research.** The exact odds and a chart for any roll: `2d6`
  makes 7 one time in 6. A seed makes a classroom's rolls repeatable.
  <br>**授業と研究。** どんなロールにも正確な確率とグラフがあります。`2d6` で 7 が出るのは6回に1回です。シードを使うと、教室でのロールを何度でも再現できます。
- **The curious and the suspicious.** Loaded dice that say they are loaded
  (`d6{6:3}`), and a test for whether a real die is fair.
  <br>**知りたい人と、疑いたい人。** イカサマと表示されるイカサマダイス（`d6{6:3}`）と、本物のダイスが公平かを調べる検定があります。

Game names are trademarks of their respective owners. Korokoro is not
affiliated with or endorsed by them; it rolls the dice their rules call for.

ゲーム名はそれぞれの権利者の商標です。Korokoro はそれらと提携しておらず、
推奨も受けていません。それぞれのルールで必要なダイスを振ります。

## Features / 機能

Dice of every kind by tap or by notation, exact odds, 44 games, Dice War, history, loaded dice marked as loaded, a command line and a tray made for a phone. [Features](docs/features.md) has the whole list.

タップやダイス表記で使うあらゆるダイス、正確な確率、44のゲーム、ダイスウォー、履歴、イカサマと表示されるイカサマダイス、コマンドライン、スマートフォン向けのトレイがあります。全部の一覧は[機能](docs/features.md)にあります。

### What's in it / 画面の紹介

Each picture is the real tray, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/korokoro/) with `pnpm screenshots:readme`, in light and dark. Every roll is from the seed `readme`, so the pictures are the same each run.

どの画像も実際のトレイです。このパッケージが描いたもので、`pnpm screenshots:readme` を使って[デモ](https://johnmorrisdotca.github.io/korokoro/)からライトとダークの両方を撮影しています。すべてのロールはシード `readme` を使うので、画像は毎回同じになります。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/odds-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/odds-desk-light.webp" alt="The Odds tab of the demo on a desk: two d20 with the higher kept and 5 added, rolled three times, showing 11 and 25 as the total on the felt, the total 16 with a luck meter, and beside it the odds of every total from 6 to 25 as a rising and falling bar chart, the expected 18.8, the spread and the chance of 15 or more" width="420">
</picture>
<br><em><strong>Exact odds.</strong> Advantage plus 5: the chance of every total, worked out and not simulated.</em>
<br><em><strong>正確な確率。</strong>アドバンテージに5を足したロールで、すべての合計の確率をシミュレーションではなく計算します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/history-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/history-desk-light.webp" alt="The History tab of the demo on a desk: two d6 plus 3 rolled six times, showing the latest roll 10 on the felt, and beside it a list of the six rolls with the time, the dice and each total, a Clear history button and the Export and import link" width="420">
</picture>
<br><em><strong>History.</strong> The latest rolls, kept on the device, with export to CSV, JSON or text.</em>
<br><em><strong>履歴。</strong>端末に残る最近のロールで、CSV、JSON、テキストに書き出せます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/pool-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/pool-desk-light.webp" alt="A dice pool in the demo on a desk: six d10 on the felt, three of them with a tick for a success because they show 8 or more, the result 3 successes, and beside it the odds chart for successes and the chance of at least 1" width="420">
</picture>
<br><em><strong>Dice pools.</strong> Count successes (<code>6d10>=8f=1</code>): the ticked dice are the ones that count.</em>
<br><em><strong>ダイスプール。</strong>成功数を数えます（<code>6d10>=8f=1</code>）。チェックの付いたダイスが、数える対象です。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/custom-dice-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/custom-dice-desk-light.webp" alt="A die of your own in the demo on a desk: three dice on the felt labelled Miss, Miss and Hit, the total 1 with a luck meter, and beside them the history of two rolls of the custom dice" width="420">
</picture>
<br><em><strong>Dice of your own.</strong> Faces you write, worth numbers or not: <code>3d[Hit=1,Miss=0,Miss=0]</code>.</em>
<br><em><strong>自分だけのダイス。</strong>面は自由に書けて、数値はあってもなくてもかまいません（<code>3d[Hit=1,Miss=0,Miss=0]</code>）。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/games-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/games-phone-light.webp" alt="Yahtzee chosen in the demo on a phone: five d6 on the felt on roll 1 of 3, the line Tap the felt to roll again, or tap a die to hold it, the reading Chance, for 20 under Yahtzee, the Copy link button, and the choice of dice, the roll history and the stats tabs" width="240">
</picture>
<br><em><strong>Games.</strong> 44 games, each read the way the game reads its dice, with the exact odds of each outcome.</em>
<br><em><strong>ゲーム。</strong>44のゲームで、それぞれの読み方で出目を読み、各結果の正確な確率を示します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/dice-war-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/dice-war-phone-light.webp" alt="Dice War in the demo on a phone: you and two computers, the scores, the last throws and the odds of your roll under the felt, after four throws with the goal set to 20 rounds" width="240">
</picture>
<br><em><strong>Dice War.</strong> Everybody rolls, the highest scores, and a tie is war; two to eight players, any of them a computer.</em>
<br><em><strong>ダイスウォー。</strong>全員が振り、いちばん大きい人が点を取り、同点なら戦争です。2〜8人で、どのプレイヤーもコンピューターにできます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/one-die-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/korokoro/main/docs/images/one-die-desk-light.webp" alt="Two single dice in the demo on a desk, each on green felt with no panels: a d20 showing 20 under the words Rolls when tapped, and a d20 showing 20 under the words Shown a face, with a Next face button under it" width="420">
</picture>
<br><em><strong>One die.</strong> A die that rolls when it is tapped, and a die that only shows the face you give it.</em>
<br><em><strong>ダイス1個。</strong>タップすると振るダイスと、指定した面を表示するだけのダイスです。</em>
</td>
<td></td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

Korokoro is an API and a tray, each usable without the other: **an API** of
plain functions (roll, read notation, work out odds, keep a history), and **a
tray** you mount into any element, which also comes as **a React component**,
**a Vue component** and **a web component**.

Korokoro は API とトレイの二つでできていて、どちらも単独で使えます。**API** は
普通の関数（振る、ダイス表記を読む、確率を計算する、履歴を残す）です。**トレイ**は
どの要素にも取り付けられ、**React コンポーネント**、**Vue コンポーネント**、**Web コンポーネント**としても使えます。

### Install / インストール

```sh
npm install @johnmorrisdotca/korokoro
pnpm add @johnmorrisdotca/korokoro
yarn add @johnmorrisdotca/korokoro
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler loads the tag from a CDN (`@1` is the major version).

ES モジュールのみで、型定義も含まれます。ブラウザ以外では Node 22 以降が必要です。バンドラーを使わないページは、CDN からタグを読み込みます（`@1` はメジャーバージョンです）。

### Install under another name / 別の名前でインストールする

The alias changes the import name in your project; it installs the same package.

別名を付けると、プロジェクトで読み込むときの名前が変わります。インストールされるのは同じパッケージです。

```sh
npm install dice@npm:@johnmorrisdotca/korokoro
```

```ts no-check
import { roll } from "dice";
```

### 1. The API alone / API だけで使う

```ts
import { checkNotation, distributionOf, roll, seededSource } from "@johnmorrisdotca/korokoro";

const read = checkNotation("4d6dl1");            // { ok: true, spec } or the part refused and why
if (read.ok) {
  const thrown = roll(read.spec, seededSource("table-7"));
  thrown.faces;                                  // [6, 4, 2, 1]: every die, in the order thrown
  thrown.kept;                                   // [true, true, true, false]: the 1 was dropped
  thrown.total;                                  // 12
  distributionOf(read.spec).probabilities;       // the exact chance of every total from 3 to 18
}
```

### 2. The tray, in plain HTML / 素の HTML でトレイを使う

```html
<div id="dice"></div>
<script type="module">
  import { mountRoller } from "@johnmorrisdotca/korokoro";

  mountRoller(document.getElementById("dice"), {
    spec: { count: 1, sides: 20, modifier: 5 },
    onRoll: (roll) => console.log(roll.total),
  });
</script>
```

### 3. React

```tsx
import { DiceRoller } from "@johnmorrisdotca/korokoro/react";

export function Table() {
  return <DiceRoller wide notation="2d20kh1+5" onRoll={(roll) => save(roll)} />;
}
```

### 4. Vue

```vue
<script setup>
import { DiceRoller } from "@johnmorrisdotca/korokoro/vue";
</script>

<template>
  <DiceRoller notation="2d20kh1+5" wide @roll="(roll) => save(roll)" />
</template>
```

### 5. A web component / Web コンポーネント

```html
<korokoro-roller notation="2d20kh1+5" wide></korokoro-roller>

<script type="module">
  import { defineRoller } from "@johnmorrisdotca/korokoro/element";

  defineRoller();
  document.addEventListener("korokoro-roll", (event) => console.log(event.detail.total));
</script>
```

[The web component](docs/web-component.md) lists every attribute and property of the element.

要素のすべての属性とプロパティは[Web コンポーネント](docs/web-component.md)にあります。

### 6. Svelte and Angular / Svelte と Angular

The same one call in the framework's mount hook, and `destroy()` on the way
out:

フレームワークのマウント時の処理で同じ呼び出しを一つ書き、終了時に
`destroy()` を呼びます。

```svelte
<script>
  import { onMount } from "svelte";
  import { mountRoller } from "@johnmorrisdotca/korokoro";
  let box;
  onMount(() => {
    const roller = mountRoller(box);
    return () => roller.destroy();
  });
</script>

<div bind:this={box}></div>
```


[In your framework](docs/frameworks.md) says what each component takes, how it renders on a server, which frameworks are proved before a release and what a developer gets.

各コンポーネントが受け取る値、サーバーでの描画、リリース前に確認するフレームワーク、開発者向けの特長は[フレームワークで使う](docs/frameworks.md)にあります。

## Examples / 例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print. The odds, the notation and the games each have a reference of their own, linked from the section that names them.

どの例も、そのままコピーすれば動きます。TypeScript の例は、ビルドしたパッケージに対して CI で実行します（`pnpm test:readme`）。推測で書いた例はなく、示している出力は実際に表示されるものです。確率、ダイス表記、ゲームには、それぞれの節からリンクした詳しい説明があります。

### A tray on a page with no script of your own / スクリプトを書かずにトレイを置く

Save this as a file and open it: dice to tap, real dice sounds, history, stats and the odds, in one tag. The module comes from a CDN, and `@1` is the major version. Each roll is an event that bubbles.

これをファイルに保存して開くと、タップできるダイス、本物のダイスの音、履歴、統計、確率がタグ一つでそろいます。モジュールは CDN から読み込み、`@1` はメジャーバージョンです。ロールのたびに、親へ伝わるイベントが発生します。

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-roller notation="2d20kh1+5" wide></korokoro-roller>
<p id="said"></p>
<script>
  document.addEventListener("korokoro-roll", (event) => {
    document.getElementById("said").textContent = `${event.detail.spec.count}d${event.detail.spec.sides} came to ${event.detail.total}`;
  });
</script>
```

### Roll with advantage, and know the odds / アドバンテージで振り、確率を調べる

The roll comes from the platform's cryptographic generator; the odds are worked out exactly, never simulated. A seeded source replays the same dice anywhere, so a table can check a roll.

ロールには端末の暗号論的乱数を使います。確率はシミュレーションではなく、正確に計算します。シードを指定すると、どこでも同じ出目を再現できるので、卓の全員がロールを確かめられます。

```ts
import { chanceAtLeast, expectedTotal, parseNotation, roll, seededSource } from "@johnmorrisdotca/korokoro";

const attack = parseNotation("2d20kh1+5")!;                    // advantage, plus 5
const thrown = roll(attack, seededSource("table"));            // the same dice for the same seed, on every device
console.log(thrown.faces, thrown.kept, "->", thrown.total);
console.log("at least 15:", chanceAtLeast(attack, 15).toFixed(4), "| average:", expectedTotal(attack));
console.log(roll(attack, seededSource("table")).total === thrown.total);
```

```text
[ 19, 12 ] [ true, false ] -> 24
at least 15: 0.7975 | average: 18.825
true
```

### From a terminal / ターミナルから使う

Three commands are the same: `korokoro`, `koro` and `roll`. They need Node 22 and nothing else, on Linux, macOS and Windows; the whole reference is under [The command line](#the-command-line--コマンドライン).

`korokoro`、`koro`、`roll` の三つは同じコマンドです。Node 22 だけがあれば、Linux、macOS、Windows で動きます。詳しくは[コマンドライン](#the-command-line--コマンドライン)をご覧ください。

```sh
npx @johnmorrisdotca/korokoro 2d20kh1+5 --seed table
npm install -g @johnmorrisdotca/korokoro
koro 6#4d6dl1 --seed table
roll 2d6+3
```

```text
2d20kh1+5: 24  [19 (12)]
4d6kh3: 8  [1 2 (1) 5]
4d6kh3: 12  [4 6 (1) 2]
…
```

### One die on a page / ページにダイスを1個置く

A single die with nothing round it: a d20 that rolls when it is tapped, and a d6 that only shows a face. The tag comes from the same script as the tray.

周りに何もないダイス1個です。タップすると振る d20 と、面を表示するだけの d6 があります。タグはトレイと同じスクリプトに入っています。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-die sides="20" size="large"></korokoro-die>
<korokoro-die sides="6" face="5" rollable="off"></korokoro-die>
```

[More examples](docs/examples.md): six ability scores in one go, a dice pool, what the notation refuses, dice of your own, a game's dice, held dice, Dice War, export and sharing, and a look of your own.

[そのほかの例](docs/examples.md)には、能力値6個をまとめて振る例、ダイスプール、ダイス表記が受け付けないもの、自作のダイス、ゲームのダイス、ホールド、ダイスウォー、書き出しと共有、見た目の変更があります。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Features](docs/features.md) | Everything the package does<br>機能の一覧 |
| [More examples](docs/examples.md) | Recipes to copy<br>コピーして使える例 |
| [Dice notation](docs/notation.md) | The whole notation and what is refused<br>ダイス表記の全体と受け付けないもの |
| [Rolls](docs/rolls.md) | What a roll returns, several rolls, held dice and seeds<br>ロールの結果、まとめ振り、ホールド、シード |
| [Odds](docs/odds.md) | Exact chances, averages and luck<br>正確な確率、平均、運 |
| [Custom dice](docs/custom-dice.md) | Dice of your own, loaded dice and sets<br>自作ダイス、イカサマダイス、セット |
| [Games and Dice War](docs/games-and-dice-war.md) | The games and how each is read<br>ゲームと出目の読み方 |
| [Find games by kind](docs/find-games.md) | Searching the games by tag<br>タグでゲームを探す |
| [The command line](docs/command-line.md) | Every option, export and dice from an address<br>すべてのオプション、書き出し、アドレスから振る |
| [In your framework](docs/frameworks.md) | What each component takes<br>各コンポーネントが受け取る値 |
| [Embedding](docs/embedding.md) | One die, and the tray on any site<br>ダイス1個と、どのサイトにも置けるトレイ |
| [Web component](docs/web-component.md) | Attributes and properties of the element<br>要素の属性とプロパティ |
| [API](docs/api.md) | What each call does<br>各呼び出しの働き |
| [Entry points](docs/entry-points.md) | Imports and first calls<br>読み込み先と最初の呼び出し |
| [Limits](docs/limits.md) | Every limit and its constant<br>すべての制限と定数 |
| [Accessibility](docs/accessibility.md) | Keyboard, screen readers and reduced motion<br>キーボード、スクリーンリーダー、動きの軽減 |
| [Languages](docs/languages.md) | English, Japanese and French<br>英語、日本語、フランス語 |
| [Sound](docs/sound.md) | The dice sounds<br>ダイスの音 |
| [Theming](docs/theming.md) | The CSS variables<br>CSS 変数 |
| [Browser support](docs/browser-support.md) | Versions that run it<br>対応するバージョン |
| [The name](docs/name.md) | Where the word comes from<br>言葉の由来 |
| [Architecture](docs/architecture.md) | How the source is laid out<br>ソースの構成 |
| [Roadmap](docs/roadmap.md) | What may come next<br>今後の予定 |
| [Development](docs/development.md) | The commands to build and check<br>ビルドと確認のコマンド |

## Dice notation / ダイス表記

<!-- moved: docs/notation.md -->

A roll is written the way a character sheet writes it, and read back the same way. The commonest are in the table on the notation page.

ロールはキャラクターシートと同じ書き方で指定し、同じ形で読み戻せます。よく使うものは、ダイス表記のページの表にあります。

[The notation page](docs/notation.md#dice-notation) has the whole table, the grammar, the formulas, the order the modifiers apply in, the success pools, and what is refused and why.

[ダイス表記のページ](docs/notation.md#dice-notation)には、表の全体、文法、式、指定を適用する順番、成功数のプール、受け付けないものとその理由があります。

## What a roll returns / ロールの結果

<!-- moved: docs/rolls.md -->

A roll is plain data: every die's face, whether it was kept, what became of it, the total, the time, the seed and the notation it was thrown from, as JSON. [Rolls](docs/rolls.md#what-a-roll-returns) shows one in full.

ロールはただのデータです。各ダイスの面、採用したかどうか、どうなったか、合計、時刻、シード、振ったときのダイス表記を JSON にできます。[ロール](docs/rolls.md#what-a-roll-returns)に実際の例があります。

## Custom dice / カスタムダイス

<!-- moved: docs/custom-dice.md -->

A custom die is its faces: up to 20 of them, each up to 16 characters, worth a number or not (`3d[Hit=1,Miss=0,Miss=0]`). [Dice of your own](docs/custom-dice.md#custom-dice) has the rules and the odds.

カスタムダイスは面の並びで決まります。面は20個まで、1面は16文字までで、数値はあってもなくてもかまいません（`3d[Hit=1,Miss=0,Miss=0]`）。[自分だけのダイス](docs/custom-dice.md#custom-dice)にルールと確率があります。

## Loaded dice, and testing a die / イカサマダイスと公平さの検定

<!-- moved: docs/custom-dice.md -->

Korokoro's own dice are fair. It can also load one (`d6{6:3}`), and then it tells everybody: the die wears a mark everywhere it appears, and `isFair` lets a site refuse anything loaded. A chi-square test says whether a real die looks fair. [More](docs/custom-dice.md#loaded-dice-and-testing-a-die).

Korokoro のダイスは公平です。重みを付けること（`d6{6:3}`）もできますが、その場合は全員に知らせます。そのダイスは表示されるすべての場所で印が付き、`isFair` を使うとサイトはイカサマのダイスを断れます。実物のダイスが公平かどうかは、カイ二乗検定で調べられます。[詳しく見る](docs/custom-dice.md#loaded-dice-and-testing-a-die)。

## Sets of dice / ダイスのセット

<!-- moved: docs/custom-dice.md -->

A set is a roll with a name, kept on the device and shared by a link. [More](docs/custom-dice.md#sets-of-dice).

セットは名前を付けたロールです。端末に保存し、リンクで共有します。[詳しく見る](docs/custom-dice.md#sets-of-dice)。

## Several rolls in one go / まとめて何回も振る

<!-- moved: docs/rolls.md -->

`6#4d6dl1` is six ability scores at once, with the highest, the lowest and the sum; `rollMany` throws them from one generator, so a seed replays the lot. [More](docs/rolls.md#several-rolls-in-one-go).

`6#4d6dl1` は能力値6個を一度に振り、最大、最小、合計も示します。`rollMany` は一つの乱数源から続けて振るので、シードですべてを再現できます。[詳しく見る](docs/rolls.md#several-rolls-in-one-go)。

## Games / ゲーム

<!-- moved: docs/games-and-dice-war.md -->

Korokoro knows the dice of 44 games and how each game reads them: Yahtzee, Risk, craps, backgammon, Catan, Farkle, chō-han (丁半), chinchirorin (チンチロリン) and more, in one searchable list, each with the exact odds of every outcome. A game is read, not run. [Games and Dice War](docs/games-and-dice-war.md#games) has the shelves, the code and the limits; the [gallery](docs/games.md) shows every game one by one.

Korokoro は44のゲームのダイスと、それぞれの出目の読み方を知っています。Yahtzee、Risk、クラップス、バックギャモン、Catan、Farkle、丁半、チンチロリンなどを一つの検索できる一覧にまとめ、すべての結果の正確な確率も示します。ゲームの出目は読みますが、ゲームを進行するわけではありません。ゲームの分類、コード、制限は[ゲームとダイスウォー](docs/games-and-dice-war.md#games)にあり、[ギャラリー](docs/games.md)では各ゲームを1つずつ見られます。

## Find games by kind / 種類でゲームを探す

<!-- moved: docs/find-games.md -->

Games are found by tag as well as by name, in English, Japanese and French. [Find games by kind](docs/find-games.md) shows the tray's search and the calls.

ゲームは名前のほかに、英語、日本語、フランス語のタグでも探せます。トレイの検索と呼び出し方は[種類でゲームを探す](docs/find-games.md)にあります。

## Dice War / ダイスウォー

<!-- moved: docs/games-and-dice-war.md -->

The one game here that is played and not only read: two to eight players, any of them a computer; everybody rolls, the highest total scores, and a tie is war. Seeded, kept as text, with exact odds, and in the tray's Games. [More](docs/games-and-dice-war.md#dice-war).

出目を読むだけでなく実際に遊べる、ただ一つのゲームです。2〜8人で、どのプレイヤーもコンピューターにできます。全員が振り、合計がいちばん大きい人が点を取り、同点なら戦争です。シードで再現でき、テキストで保存でき、正確な確率が分かります。トレイの「ゲーム」にあります。[詳しく見る](docs/games-and-dice-war.md#dice-war)。

## Holding dice / ダイスをホールドする

<!-- moved: docs/rolls.md -->

`rollHeld` keeps some dice of a roll and throws the rest again from the same source, as Yahtzee and Farkle do, so a seeded game replays. [More](docs/rolls.md#holding-dice).

`rollHeld` は、Yahtzee や Farkle のように、一部のダイスを残して、ほかを同じ乱数源で振り直します。そのため、シードを使ったゲームは再現できます。[詳しく見る](docs/rolls.md#holding-dice)。

## Odds / 確率

<!-- moved: docs/odds.md -->

The odds are worked out, never simulated: the chance of a total, of at least a target, the average, the spread, the most likely total and how lucky a throw was, for every notation it reads, including pools and formulas. [Odds](docs/odds.md#odds) shows each call.

確率はシミュレーションではなく計算します。ある合計が出る確率、目標以上になる確率、平均、ばらつき、いちばん出やすい合計、そのロールがどれだけ運がよかったかを、プールや式を含め、読み取れるすべてのダイス表記について調べられます。[確率](docs/odds.md#odds)にそれぞれの呼び出し方があります。

## The command line / コマンドライン

<!-- moved: docs/command-line.md -->

Installing the package puts three commands on the path, `korokoro`, `koro` and `roll`, which are the same: `roll 2d6+3`. They need Node 22 or later and nothing else, and print the roll, the odds, a game, JSON or CSV. [The command line](docs/command-line.md#the-command-line) has every option and the output of each command.

パッケージをインストールすると、`korokoro`、`koro`、`roll` の三つのコマンドが使えます。どれも同じです（`roll 2d6+3`）。Node 22 以降だけが必要で、ロール、確率、ゲーム、JSON、CSV を表示します。すべてのオプションと各コマンドの出力は[コマンドライン](docs/command-line.md#the-command-line)にあります。

## Export / 書き出し

<!-- moved: docs/command-line.md -->

A history is written out three ways: CSV for a spreadsheet, JSON that reads back in, and plain text. [More](docs/command-line.md#export).

履歴は三つの形で書き出せます。表計算ソフト向けの CSV、読み込み直せる JSON、普通のテキストです。[詳しく見る](docs/command-line.md#export)。

## Dice from an address / アドレスでダイスを振る

<!-- moved: docs/command-line.md -->

A page at `api/` shows a roll as plain text from its address, in your browser, for a link, a bookmark or a frame. [More](docs/command-line.md#dice-from-an-address).

`api/` のページは、アドレスで指定したロールを、ブラウザ上で普通のテキストとして表示します。リンク、ブックマーク、フレームに使えます。[詳しく見る](docs/command-line.md#dice-from-an-address)。

## Seeded and shared rolls / シードと共有したロール

<!-- moved: docs/rolls.md -->

Under **Randomness** the tray switches between **Fair**, the device's cryptographic generator, and **Seeded**, where the same seed throws the same sequence everywhere, so anybody can check a roll die for die. [More](docs/rolls.md#seeded-and-shared-rolls).

トレイの「**乱数**」では、端末の暗号論的乱数を使う「**公平**」と、同じシードならどこでも同じ順番で出る「**シード**」を切り替えます。そのため、だれでもロールを1個ずつ確かめられます。[詳しく見る](docs/rolls.md#seeded-and-shared-rolls)。

## One die on its own / ダイス1個だけを使う

<!-- moved: docs/embedding.md -->

A single die with nothing round it, that rolls when tapped or only shows a face: `mountDie` and the `<korokoro-die>` tag. [Embedding](docs/embedding.md#one-die-on-its-own) has the options.

周りに何もないダイス1個で、タップすると振るか、面を表示するだけにできます。`mountDie` と `<korokoro-die>` タグを使います。オプションは[埋め込み](docs/embedding.md#one-die-on-its-own)にあります。

## Embed it on any site / どのサイトにも埋め込む

<!-- moved: docs/embedding.md -->

The [shared builder](https://johnmorrisdotca.github.io/korokoro/builder.html) previews a tray or one die and writes code for your page. The tray fits an iframe or one tag, in three sizes. [Embedding](docs/embedding.md#embed-it-on-any-site) has the address and the sizes.

[共有ビルダー](https://johnmorrisdotca.github.io/korokoro/builder.html)では、トレイやダイス1個をプレビューして、ページ用のコードを作れます。トレイは iframe かタグ一つで置け、大きさは三つあります。アドレスと大きさは[埋め込み](docs/embedding.md#embed-it-on-any-site)にあります。

## Sound / 音

<!-- moved: docs/sound.md -->

The tray plays recordings of real dice, with a mute button, and `sound: false` turns it off. [Sound](docs/sound.md) has the details and the source of the recordings.

トレイは本物のダイスを録音した音を鳴らします。消音ボタンがあり、`sound: false` で無効にできます。詳しい動きと録音の出どころは[音](docs/sound.md)にあります。

## API

<!-- moved: docs/api.md -->

Every function is pure unless it says otherwise, every type is exported, and each has a doc comment your editor will show. The [API reference](https://johnmorrisdotca.github.io/korokoro/api.html), made from the source by `pnpm docs:site`, lists every export of every entry point with its signature and its doc comment. [The API page](docs/api.md#api) says what each call does, by what it is for.

特に書いていない限り、すべての関数は副作用がありません。型はすべて公開していて、エディターに表示される説明コメントがあります。[API リファレンス](https://johnmorrisdotca.github.io/korokoro/api.html)は `pnpm docs:site` でソースから作り、すべてのエントリポイントの公開項目を、シグネチャと説明コメント付きで載せています。[API のページ](docs/api.md#api)は、目的ごとに各呼び出しを説明します。

[Entry points and first calls](docs/entry-points.md) lists what each import holds and the calls to learn first.

[エントリポイントと最初の呼び出し](docs/entry-points.md)に、各読み込み先の内容と、はじめに覚える呼び出しがあります。

## Theming / 見た目の変更

<!-- moved: docs/theming.md -->

Every colour is a CSS variable, passed as `theme`. [Theming](docs/theming.md) lists them.

色はすべて CSS 変数で、`theme` として渡します。一覧は[見た目の変更](docs/theming.md)にあります。

## Limits / 制限

<!-- moved: docs/limits.md -->

The limits are exported constants: a typed roll or the tray takes 1 to 10 dice, code may ask for up to 100, and a history keeps 500 rolls. [Limits](docs/limits.md) lists every one.

制限は公開している定数です。入力したロールやトレイは1〜10個、コードからは100個まで指定でき、履歴には500回分が残ります。すべての制限は[制限](docs/limits.md)にあります。

## Accessibility / アクセシビリティ

<!-- moved: docs/accessibility.md -->

Every control is a native one, results are announced to screen readers, nothing depends on colour alone and reduced motion is respected. [Accessibility](docs/accessibility.md) has the whole list, and what is not done yet.

すべての操作部品はブラウザ標準のもので、結果はスクリーンリーダーに読み上げられ、色だけに頼る表示はなく、動きを減らす設定にも従います。全部の一覧と、まだできていないことは[アクセシビリティ](docs/accessibility.md)にあります。

## Browser support / 対応ブラウザ

<!-- moved: docs/browser-support.md -->

Any browser from the last few years, and Node 22 and later for the core. [Browser support](docs/browser-support.md) has the versions.

ここ数年のブラウザで使えます。中心部分は Node 22 以降でも動きます。バージョンは[対応ブラウザ](docs/browser-support.md)にあります。

## Languages / 言語

<!-- moved: docs/languages.md -->

The tray speaks English, Japanese and French. The Japanese has not yet been reviewed by a native reader. [Languages](docs/languages.md) says how the language is chosen and where every string is listed.

トレイは英語、日本語、フランス語に対応しています。日本語は、まだ日本語を母語とする人の確認を受けていません。言語の選び方と、すべての文言の一覧は[言語](docs/languages.md)にあります。

## Roadmap / 今後の予定

<!-- moved: docs/roadmap.md -->

More notation and more games, standalone command line programs and documentation in Japanese are planned. [Roadmap](docs/roadmap.md) has the list, and what is left out on purpose.

ダイス表記とゲームの追加、単体で動くコマンドラインのプログラム、日本語の説明書を予定しています。一覧と、あえて入れないものは[今後の予定](docs/roadmap.md)にあります。

## Architecture / 構成

<!-- moved: docs/architecture.md -->

The core is plain functions over plain data with no DOM and no dependency: dice, notation, exact odds, history and statistics, each in a module of its own, and the command line a pure function too. The tray is a small DOM layer, and the React and Vue components and the custom element are thin wrappers around it, each its own entry point, so a page loads only what it uses. The tabletop games are data: a preset is a line of dice and a named reading. [Architecture](docs/architecture.md#architecture) lists every source file and what it does.

中心部分は、DOM も依存パッケージも使わず、普通のデータを扱う普通の関数です。ダイス、ダイス表記、正確な確率、履歴と統計はそれぞれ別のモジュールで、コマンドラインも副作用のない関数です。トレイは小さな DOM の層で、React と Vue のコンポーネントとカスタム要素は、それを薄く包んだものです。それぞれ別のエントリポイントなので、ページは使うものだけを読み込みます。テーブルゲームはデータです。1つのゲームは、ダイスの指定と読み方の名前を書いた1行です。[構成](docs/architecture.md#architecture)に、すべてのソースファイルと役割があります。

<a name="the-name"></a>

## The name / 名前の由来

<!-- moved: docs/name.md -->

*Korokoro* (コロコロ) is a Japanese sound-word for something small and round rolling along. [The name](docs/name.md) says more.

「コロコロ」は、小さくて丸いものが転がる様子を表す日本語の言葉です。くわしくは[名前の由来](docs/name.md)をご覧ください。

## Where it comes from, and where it is used / 生まれた場所と使われている場所

Korokoro was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. The
site needed dice that were fair and that anybody could check, and once they
existed they seemed worth sharing.

Korokoro は、自分のペースで遊ぶボードゲーム、パズル、カードゲーム、ダイスゲームのサイト
[Itsutsu](https://itsutsu.com) のために作りました。「五つ」は日本語で「5つ」のことで、サイトが最初に扱ったゲーム、
五目並べにちなんでいます。サイトには、公平で、だれでも確かめられるダイスが必要でした。
できあがってみると、ほかの人にも使ってもらう価値があると思えました。

### Used by / 使っているサイト

- [Itsutsu](https://itsutsu.com), for its dice.
  <br>[Itsutsu](https://itsutsu.com)（サイトのダイスに使っています）。

That is the whole list so far. Using Korokoro in something? Open an *Add my
project* issue and we will add you.

今のところ、一覧はこれで全部です。Korokoro を何かで使っていますか。*Add my
project* の Issue を開いていただければ、追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Korokoro is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Korokoro は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Korokoro.** All the demos share one header and footer and link to each other.

**このパッケージは Korokoro です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->
## Development / 開発

`pnpm check` is the gate: format, lint, types, build, coverage, package and file sizes. [Development](docs/development.md) lists every command.

`pnpm check` で、書式、lint、型、ビルド、カバレッジ、配布パッケージ、ファイルの大きさを確認します。すべてのコマンドは[開発](docs/development.md)にあります。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md); the commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md), and [docs/migrating.md](./docs/migrating.md) for the one change so far that needs a second look: what `r` means. The latest release, 1.18.1, stops buttons, tabs and other controls being selected as text when they are pressed or dragged.

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。これまでで一度だけ見直しが必要だった変更、`r` の意味については [docs/migrating.md](./docs/migrating.md) にあります。最新のリリース 1.18.1 では、ボタンやタブなどを押したりドラッグしたりしても、文字が選択されないようにしました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The dice recordings are CC0; see
[SOUNDS.md](./SOUNDS.md).

[MIT](./LICENSE) © John Morris。ダイスの録音は CC0 です。
[SOUNDS.md](./SOUNDS.md) をご覧ください。
