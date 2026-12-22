# In your framework / フレームワークで使う

Notes on each component. The code to start from is in the [README](../README.md#use-it-in-your-project--プロジェクトで使う).

各コンポーネントの説明です。最初に使うコードは README にあります。[README](../README.md#use-it-in-your-project--プロジェクトで使う) に戻る。

## React

The component takes the tray's options as props, `notation` as a shorter way
to give the dice (the tray follows it when it changes), and any attribute for
its `<div>`. The tray mounts in the browser after the first render, so server
rendering draws an empty box and nothing needs a provider. In Next.js, use it
from a client component (`"use client"`).

コンポーネントは、トレイのオプションを props として受け取ります。ダイスを短く指定する
`notation`（値が変わるとトレイも切り替わります）と、`<div>` に付ける任意の属性も受け取ります。
トレイは最初の描画のあと、ブラウザで取り付けます。サーバーでの描画は空の箱になり、
プロバイダーは必要ありません。Next.js では、クライアントコンポーネント（`"use client"`）で使います。

## Vue

The props are the tray's options, with `notation` as a shorter way to give the
dice, and each roll is a `roll` event. The dice and `locale` are followed as
they change; `roll()`, `history()`, `setSpec()` and `setLocale()` are there on
a template ref. It renders an empty box on the server (Nuxt included) and
mounts the tray in the browser. Vue 3.3 or later.

props はトレイのオプションで、ダイスを短く指定する `notation` もあります。ロールのたびに
`roll` イベントが発生します。ダイスと `locale` は、値が変わるとトレイに反映します。テンプレート参照から
`roll()`、`history()`、`setSpec()`、`setLocale()` を呼べます。サーバー（Nuxt を含む）では空の箱を描画し、
ブラウザでトレイを取り付けます。Vue 3.3 以降が必要です。

## A web component / Web コンポーネント

A custom element, for any page and any framework that renders HTML. Call
`defineRoller()` once; each roll is a `korokoro-roll` event that bubbles, with
the roll as its `detail`.

HTML を描画するどのページやフレームワークでも使えるカスタム要素です。`defineRoller()` を一度だけ
呼びます。ロールのたびに、親へ伝わる `korokoro-roll` イベントが発生し、`detail` にロールが入ります。

## Angular

The same call, after the first render.

最初の描画のあとで、同じ呼び出しをします。

```ts no-check
// Angular: in a standalone component with <div #box></div> in its template
private box = viewChild.required<ElementRef<HTMLElement>>("box");
constructor() {
  afterNextRender(() => (this.roller = mountRoller(this.box().nativeElement)));
}
ngOnDestroy() {
  this.roller?.destroy();
}
```

## Every framework / すべてのフレームワーク

Each of the six (Vue, Svelte, Angular, React, the web component and a plain
page) is built from the packed tarball and rolled in Chromium and WebKit by
`scripts/check-frameworks.mjs` before a release names it.

6つ（Vue、Svelte、Angular、React、Web コンポーネント、普通のページ）はすべて、リリースで対応を
うたう前に、`scripts/check-frameworks.mjs` が梱包した tarball からビルドし、Chromium と WebKit で
実際に振って確認します。

## What a developer gets / 開発者向けの特長

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export.
  <br>**型の付いた結果。** すべてに TypeScript の型があり、すべての公開項目に説明コメントがあります。
- **A random source you can replace.** The default is the platform's
  cryptographic generator; `seededSource("any text")` is reproducible; and
  anything with a `next()` that returns a 32-bit number will do.
  <br>**差し替えられる乱数源。** 標準は端末の暗号論的乱数です。`seededSource("any text")` は再現でき、32ビットの数値を返す `next()` があれば何でも使えます。
- **No dependencies**, ES modules, a `default` export condition for tools that
  resolve from CommonJS, and `sideEffects: false`, so a bundler drops what
  you do not import.
  <br>**依存パッケージなし。** ES モジュールで、CommonJS から解決するツール向けの `default` の条件と `sideEffects: false` があるので、バンドラーは使わないものを取り除きます。
- **Sizes.** Rolling, notation and odds alone are about 16 kB minified (6 kB
  gzipped) once a bundler has shaken the rest out. With the tray it is about
  98 kB (35 kB gzipped). The recorded sounds are another 36 kB (23 kB
  gzipped), fetched only when a roll first needs them.
  <br>**大きさ。** バンドラーが使わない部分を除くと、ロール、ダイス表記、確率だけならミニファイ後で約 16 kB（gzip で 6 kB）です。トレイを入れると約 98 kB（gzip で 35 kB）です。録音した音はさらに 36 kB（gzip で 23 kB）で、ロールで初めて必要になったときだけ取得します。
- **Where it runs.** Browsers from Chrome and Edge 111, Firefox 113 and Safari
  16.2. The core runs in Node 22 and later, Deno and Bun.
  <br>**動く環境。** Chrome と Edge 111、Firefox 113、Safari 16.2 以降のブラウザです。中心部分は Node 22 以降、Deno、Bun で動きます。
