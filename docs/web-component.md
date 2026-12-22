# The web component / Web コンポーネント

Every attribute and property of `<korokoro-roller>`. Back to the [README](../README.md#5-a-web-component--web-コンポーネント).

`<korokoro-roller>` のすべての属性とプロパティです。[README](../README.md#5-a-web-component--web-コンポーネント) に戻る。

## With no call at all / 呼び出しを書かずに使う

Or with no call at all: importing `@johnmorrisdotca/korokoro/element/define`
registers the element by being imported, so one script tag is the whole of
it, [from a CDN](plain-output.md#from-a-cdn-with-nothing-to-install) or
from your own bundle:

呼び出しを一つも書かない方法もあります。`@johnmorrisdotca/korokoro/element/define` を
読み込むだけで要素が登録されるので、スクリプトタグ一つで済みます。
[CDN から](plain-output.md#from-a-cdn-with-nothing-to-install)読み込むことも、
自分のバンドルに入れることもできます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js"></script>
<korokoro-roller notation="2d20kh1+5"></korokoro-roller>
```

## Attributes of the web component / Web コンポーネントの属性

| Attribute / 属性 | What it does / 働き |
| --- | --- |
| `notation` | The dice showing at first, and again whenever it changes<br>最初に表示するダイス。変わるたびに反映します |
| `lang` | `ja` for Japanese, `fr` for French, anything else English; the page's own language when left out<br>日本語は `ja`、フランス語は `fr`、ほかは英語。省略するとページの言語に合わせます |
| `wide` | Tray and panels side by side on a wide screen<br>広い画面でトレイとパネルを横に並べます |
| `size` | `small` is the felt and the result alone, `medium` adds the choice of dice, `large` (or left out) is everything<br>`small` はフェルトと結果だけ、`medium` はダイスの選択も付き、`large`（省略時）はすべてです |
| `sound="off"` | No sound and no mute button<br>音も消音ボタンもなくします |
| `hold="off"` | Dice are not held<br>ダイスをホールドしません |
| `placeholder="off"` | The opening dice are the user's own roll<br>最初のダイスを利用者自身のロールとして扱います |
| `keyboard="off"` | Space rolls only when the focus is inside the tray<br>トレイ内にフォーカスがあるときだけ、スペースキーで振ります |
| `language-chooser` | The tray's own choice of English or 日本語<br>トレイ内に英語と日本語の選択欄を表示します |
| `dice-war` | [Dice War](../README.md#dice-war--ダイスウォー) among the games<br>ゲームの中にダイスウォーを加えます |
| `storage="none"`, `storage-key` | Keep no history; or the key it is kept under<br>履歴を残しません。または、保存するキーを指定します |
| `animation-ms`, `share-base`, `query` | As the options of the same names<br>同じ名前のオプションと同じです |
| `cloth` | The felt's cloth: `green` (unless said), `blue`, `red`, `black` or `wood`, the family's five; changed in place, keeping the dice and the rolls<br>フェルトの色：`green`（指定なしの場合）、`blue`、`red`、`black`、`wood` の5色。ダイスとロールを保ったまま変わります |
| `width` | Pixel width, within the available host space<br>ピクセル単位の幅。置き場所の幅は超えません |
| `theme` | `light`, `dark` or `auto` for the controls<br>操作部品の `light`、`dark`、`auto` |
| `label` | An accessible name for the dice group<br>ダイスのグループの読み上げ名 |
| `seed` | The same seed gives the same sequence of throws<br>同じシードなら同じ順番の出目になります |
| `one-pip` | The colour of a d6's one pip: `red` (unless said) or `black`; changed in place<br>d6 の1の目の色：`red`（指定なしの場合）か `black`。その場で変わります |

What an attribute cannot carry (custom CSS variables, your own words, your own sound) goes
on the element's `options` property. React 19, Vue 3 and Svelte 5 set a
property rather than an attribute on a custom element that has one of the
name. Every watched attribute is reflected as a property, with camel-case
aliases for hyphenated names. The die's existing numeric `face` getter remains,
and `die.face = 5` still sets the `face` attribute. `roll()`, `setSpec()` and `history` are
on the element. The tray is drawn in the element's own light DOM, so the
page's `--kk-…` variables theme it as they do a mounted tray.

属性で表せないもの（独自の CSS 変数、独自の文言、独自の音）は、要素の `options` プロパティに
指定します。React 19、Vue 3、Svelte 5 は、カスタム要素に同じ名前のプロパティがあると、属性ではなく
プロパティを設定します。監視しているすべての属性はプロパティにも反映し、ハイフンを含む名前には
キャメルケースの別名があります。ダイスの `face` が数値を返す動きはそのままで、`die.face = 5` は
これまでどおり `face` 属性を設定します。`roll()`、`setSpec()`、`history` は要素にあります。トレイは要素自体の
ライト DOM に描くので、取り付けたトレイと同じように、ページの `--kk-…` 変数で見た目を変えられます。
