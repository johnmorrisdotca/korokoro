# Entry points / エントリポイント

What each import holds, and the calls to learn first. Back to the [README](../README.md#api).

各読み込み先の内容と、はじめに覚える呼び出しです。[README](../README.md#api) に戻る。

## Entry points / エントリポイント

| Import / 読み込み先 | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/korokoro` | Dice, notation, exact odds, history and statistics, games, Dice War, export and sharing, and the tray to mount<br>ダイス、ダイス表記、正確な確率、履歴と統計、ゲーム、ダイスウォー、書き出しと共有、取り付けるトレイ |
| `@johnmorrisdotca/korokoro/react` | `DiceRoller`: the tray as a React component<br>`DiceRoller`：React コンポーネントのトレイ |
| `@johnmorrisdotca/korokoro/vue` | `DiceRoller`: the tray as a Vue component<br>`DiceRoller`：Vue コンポーネントのトレイ |
| `@johnmorrisdotca/korokoro/element` | The custom elements, defined by `defineRoller()`<br>`defineRoller()` で定義するカスタム要素 |
| `@johnmorrisdotca/korokoro/element/define` | Defines `<korokoro-roller>` and `<korokoro-die>` by being imported<br>読み込むだけで `<korokoro-roller>` と `<korokoro-die>` を定義します |
| `@johnmorrisdotca/korokoro/sounds` | The recorded dice, as base64 AAC audio, fetched by the first roll that needs them<br>録音したダイスの音（base64 の AAC）。初めて必要になったロールで取得します |

## The calls to learn first / はじめに覚える呼び出し

| Call / 呼び出し | What it does / 働き |
| --- | --- |
| `parseNotation(text)` and `checkNotation(text)` | A roll read from notation, or `null`; or the part refused and why<br>ダイス表記から読み取ったロール、または `null`。あるいは受け付けない部分と理由 |
| `roll(spec, source?)` | A roll: every die, what became of it, the total<br>1回のロール：すべてのダイス、それぞれがどうなったか、合計 |
| `seededSource(text)` | A source that throws the same dice for the same seed<br>同じシードなら同じ出目になる乱数源 |
| `chanceAtLeast(spec, n)`, `expectedTotal(spec)`, `distributionOf(spec)` | Exact odds<br>正確な確率 |
| `rollMany`, `rollHeld`, `rollPreset` | Several rolls, held dice, and a game's dice<br>まとめ振り、ダイスのホールド、ゲームのダイス |
| `mountRoller(element, options)` | The tray<br>トレイ |
