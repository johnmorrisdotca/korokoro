---
title: トレイの埋め込み
section: how-to
order: 5
description: トレイ、タグ、iframeを表示し、送信元を確認してメッセージを受け取ります。
---

## コードから表示する

```ts no-run
import { mountRoller } from "@johnmorrisdotca/korokoro";
const target = document.createElement("div");
document.body.append(target);
const tray = mountRoller(target, { spec: { count: 2, sides: 6 }, storage: null, sound: false, onRoll: (result) => console.log(result.total) });
tray.roll();
tray.destroy();
```

`storage: null`では履歴を保存しません。画面を取り除くときに`destroy()`を呼びます。1個のダイスには[mountDie](api:mountDie)を使えます。[React](entry:react)と[Vue](entry:vue)のコンポーネントもあります。

## タグまたはiframeを使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-roller notation="2d6" size="small" sound="off"></korokoro-roller>
```

[ダイス1個だけの例（2つ）](https://johnmorrisdotca.github.io/korokoro/?lang=ja#one-die)と[トレイ](https://johnmorrisdotca.github.io/korokoro/embed/?notation=2d6&size=small&lang=ja)は、ここから試せます。iframeは何も保存しません。詳しくは[属性、イベント、埋め込みの資料（英語）](../../embedding.md)をご覧ください。

## 自分で設定する

[埋め込みビルダー](https://johnmorrisdotca.github.io/korokoro/builder.html?lang=ja)で**ダイストレイ**か**ダイス1個**を選びます。表示の大きさを決めて、プレビューでダイスを試します。**埋め込みページを開く**を押すと、同じ設定で別のページに表示されます。

**コード**の下でタブを選び、**コードをコピー**を押します。アドレスの入力を求めるページには、**iframe URL**を使います。**このダイスへのリンクをコピー**で、設定と選んだタブを共有できます。**最初からやり直す**を押すと、選んだトレイやダイスの設定が初期値に戻ります。

## iframeのメッセージを受け取る

```ts no-run
const frame = document.querySelector<HTMLIFrameElement>("iframe");
window.addEventListener("message", (event) => {
  if (!frame || event.origin !== "https://johnmorrisdotca.github.io" || event.source !== frame.contentWindow) return;
  console.log(event.data.type);
});
```

送信元のoriginとiframeの両方を確認します。ネイティブ要素のイベントはShadow DOMの境界を越えて届き、iframeはJSONで表せる内容を転送します。
