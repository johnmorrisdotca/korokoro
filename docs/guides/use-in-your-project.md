---
title: Use it in your project
section: how-to
order: 6
description: A script tag, an iframe, Vite, React, Vue, TypeScript and Node, each as a tested example to copy.
---

Each example below is a file of the repository that is run against the packed package before a change is merged, so it can be copied as it is.

## A script tag

One module from a CDN adds the tag to any page. The `@1` is the major version.

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-roller notation="2d6" size="medium"></korokoro-roller>
```

## iframe

For a page that allows no scripts. The frame stores nothing.

```html
<!doctype html>
<meta charset="utf-8">
<title>Dice</title>
<iframe src="https://johnmorrisdotca.github.io/korokoro/embed/?dice=2d6&amp;size=medium" title="Korokoro dice tray" width="360" height="1320" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

Install the package, then keep these two files side by side and run `vite`.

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

The component and the entry that mounts it. The page holds `<div id="dice"></div>` and loads `main.tsx`.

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

[`DiceRoller`](entry:react) is also there, when the tray only needs to be a React component.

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

[`DiceRoller`](entry:vue) is also there as a Vue component.

## TypeScript and Node

The package has its own types. Rolls and odds need no page.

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
