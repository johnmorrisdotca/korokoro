# Find games by kind / 種類でゲームを探す

Searching the games by tag, in the tray and in code. Back to the [README](../README.md#find-games-by-kind--種類でゲームを探す).

トレイとコードで、タグを使ってゲームを探す方法です。[README](../README.md#find-games-by-kind--種類でゲームを探す) に戻る。

## Find games by kind / 種類でゲームを探す

Type **push your luck** in the tray's Games search to find Farkle and Pig,
or **roll-and-write** to find Yahtzee. Tags match in English, Japanese and
French, whichever language the tray is set to. Try **出目の組み合わせ** for
matching dice or **pair ou impair** for chō-han.

トレイの「ゲーム」の検索に **push your luck** と入力すると Farkle と Pig が、
**roll-and-write** と入力すると Yahtzee が見つかります。トレイの言語の設定にかかわらず、英語、日本語、
フランス語のタグが使えます。同じ目をそろえるゲームは **出目の組み合わせ**、丁半は **pair ou impair** で
試してください。

In code, `findPresets("roll-and-write")` finds Yahtzee. Pass a shelf and tag
with `findPresets("", { family: "dice", tag: "dice-poker" })` to find the
poker-style dice games on that shelf. A list of tag ids matches any one
of them. Every built-in preset has sorted `tags`, including broader kinds,
and `TAGS` gives their names and readings. Use `presetFacets(search, filter).tags`
to count the matching games by tag. The game list in `--games --json` carries
the same tag ids.

コードでは、`findPresets("roll-and-write")` で Yahtzee が見つかります。
`findPresets("", { family: "dice", tag: "dice-poker" })` のように分類とタグを渡すと、その分類の
ポーカー系ダイスゲームが見つかります。タグ ID の一覧を渡すと、どれか一つに一致するものを返します。
組み込みのゲームには、上位の分類も含む、並べ替えた `tags` があり、`TAGS` で名前と読みが分かります。
タグごとのゲーム数は `presetFacets(search, filter).tags` で数えます。`--games --json` のゲーム一覧にも、
同じタグ ID が入ります。
