---
title: プロジェクトで使う
section: how-to
order: 6
description: スクリプトタグ、iframe、Vite、React、Vue、TypeScript、Node の、テスト済みでコピーできる例です。
---

下の例はどれもリポジトリ内のファイルです。パッケージをまとめた形で実行して確かめているので、そのままコピーして使えます。

## スクリプトタグ

CDN のモジュールを一つ読み込むだけで、どのページでも `<korokoro-roller>` タグが使えます。`@1` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-roller notation="2d6" size="medium"></korokoro-roller>
```

## iframe

スクリプトを使えないページ向けです。フレームには何も保存されません。

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<iframe src="https://johnmorrisdotca.github.io/korokoro/embed/?dice=2d6&amp;size=medium" title="Korokoro dice tray" width="360" height="1320" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

パッケージをインストールし、次の2つのファイルを同じ場所に置いて `vite` を実行します。

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<div id="dice"></div>
<script type="module" src="./main.ts"></script>
```

```ts no-run
import "@johnmorrisdotca/korokoro/element/define";

const tray = document.createElement("korokoro-roller");
for (const [name, value] of Object.entries({
  notation: "2d6",
  size: "medium",
}))
  tray.setAttribute(name, value);
document.querySelector("#dice")!.append(tray);
```

## React

コンポーネントと、それを表示するエントリーファイルです。ページには `<div id="dice"></div>` を置き、`main.tsx` を読み込みます。

```tsx
import "@johnmorrisdotca/korokoro/element/define";
import { createElement } from "react";

export function Table() {
  return createElement("korokoro-roller", {
    notation: "2d6",
    size: "medium",
  });
}
```

```tsx
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Table } from "./Table";

createRoot(document.querySelector("#dice")!).render(createElement(Table));
```

トレイを React コンポーネントとして使うだけなら、[`DiceRoller`](entry:react) もあります。

## Vue

```ts no-run
import "@johnmorrisdotca/korokoro/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("korokoro-roller", {
    notation: "2d6",
    size: "medium",
  }),
}).mount("#dice");
```

Vue コンポーネントの [`DiceRoller`](entry:vue) もあります。

## TypeScript と Node

型定義はパッケージに含まれています。ダイスを振る処理や確率の計算は、Web ページがなくても動きます。

```ts no-run
import { type Roll, parseNotation, roll, seededSource } from "@johnmorrisdotca/korokoro";

const spec = parseNotation("2d6+3");
if (spec === null) throw new Error("The notation cannot be rolled");
const result: Roll = roll(spec, seededSource("first-table"), 0);
console.log(result.faces.length, result.total === result.faces[0]! + result.faces[1]! + 3);
```

```js no-run
import { expectedTotal, parseNotation } from "@johnmorrisdotca/korokoro";

const spec = parseNotation("2d6+3");
console.log(spec === null ? "cannot be rolled" : expectedTotal(spec));
```
