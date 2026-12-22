# Accessibility / アクセシビリティ

What the tray does for a keyboard, a screen reader and reduced motion. Back to the [README](../README.md#accessibility--アクセシビリティ).

キーボード、スクリーンリーダー、動きの軽減について、トレイが行うことです。[README](../README.md#accessibility--アクセシビリティ) に戻る。

## Accessibility / アクセシビリティ

- **Every control is a real control.** The tray's controls are native buttons, fields and summaries, at least 44 pixels square, and nothing needs a hover or a long press. Space rolls (or a tap on the felt), and a die on the felt can be held from the keyboard.
  <br>**操作部品はすべて本物の部品です。** トレイの操作部品はブラウザ標準のボタン、入力欄、開閉欄で、44ピクセル四方以上あり、マウスを重ねる操作や長押しは必要ありません。スペースキー（またはフェルトのタップ）で振り、フェルトのダイスはキーボードでホールドできます。
- **Results are spoken.** Each result is announced politely as it lands, in a live region, and the dice that will be rolled are said aloud as they change. A die is named by its face and what became of it ("d6: 6, exploded"). Dice War says its status in a polite line and lists the scores as a list.
  <br>**結果は読み上げます。** 結果はダイスが止まるたびに、ライブリージョンで控えめに知らせます。これから振るダイスは、変わるたびに読み上げます。ダイスには、面とその結果を表す名前が付きます（"d6: 6, exploded"）。ダイスウォーは状況を控えめな行で伝え、得点は一覧にします。
- **Nothing depends on colour alone.** A die dropped, held, exploded or counted as a success is marked by shape (faded and struck through, a pin, a mark) as well as by colour, and a loaded die wears a mark everywhere it appears.
  <br>**色だけに頼る表示はありません。** 除外、ホールド、爆発、成功のダイスは、色に加えて形（薄くして取り消し線、ピン、印）でも示し、イカサマダイスは表示されるすべての場所で印が付きます。
- **Reduced motion is respected.** The tumble and the landing are skipped on a device that asks for less motion, and the sound starts off there too. Nothing on the felt moves when the dice land: the box stays one size.
  <br>**動きを減らす設定に従います。** その設定の端末では、転がる動きと着地の動きを省き、音も最初はオフです。ダイスが止まるとき、フェルトの上のものは動かず、枠の大きさは変わりません。
- **Sound is optional and never the only sign.** The speaker button mutes it and the choice is remembered; every roll is also written down.
  <br>**音は任意で、音だけで伝えることはありません。** スピーカーのボタンで消音でき、選んだ状態は記憶します。すべてのロールは文字でも表示します。
- **Light and dark** follow the page, and every colour is a custom property (see [Theming](../README.md#theming--見た目の変更)). The browser suite uses axe to check contrast and accessible names in the demo, embeds and documentation.
  <br>**ライトとダーク**はページに合わせ、色はすべてカスタムプロパティです（[見た目の変更](../README.md#theming--見た目の変更)）。ブラウザのテストでは axe を使い、デモ、埋め込み、説明書のコントラストと操作部品の名前を確認します。
- **Not yet.** The felt's dice are drawn as pictures, so a screen reader hears them through the result line and not die by die on the felt. The Japanese has not been read by a native reader (see [Languages](../README.md#languages--言語)).
  <br>**まだできていないこと。** フェルトのダイスは絵として描くので、スクリーンリーダーは、フェルトのダイスを1個ずつではなく、結果の行で伝えます。日本語は、まだ日本語を母語とする人が読んで確認していません（[言語](../README.md#languages--言語)）。
