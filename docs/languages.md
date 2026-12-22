# Languages / 言語

The languages of the tray and how to correct them. Back to the [README](../README.md#languages--言語).

トレイの言語と、直し方です。[README](../README.md#languages--言語) に戻る。

## Languages / 言語

English, Japanese and French, chosen by `locale` or the page's `lang`, or by the
reader where a page turns on `languageChooser`. The demo has a chooser of its
own, follows the browser's language on a first visit, and takes `?lang=ja` or
`?lang=en` in the address. **Japanese:
included; not yet reviewed by a native reader. Corrections welcome.** Every
Japanese string is listed beside its English in
[docs/strings-ja.md](strings-ja.md), and there is an issue template
for fixing one. French: every string is listed beside its English in
[docs/strings-fr.md](strings-fr.md); the command line speaks it with
`--lang fr`, and the demo's own chooser stays English and Japanese. Any other language is a table of your own passed as `strings`.

英語、日本語、フランス語に対応し、`locale` かページの `lang` で選びます。ページが `languageChooser` を
有効にすると、利用者が選べます。デモには独自の選択欄があり、初めての訪問ではブラウザの言語に合わせ、
アドレスの `?lang=ja` や `?lang=en` も使えます。**日本語は入っていますが、まだ日本語を母語とする人の
確認を受けていません。修正を歓迎します。** すべての日本語の文言は、英語と並べて
[docs/strings-ja.md](strings-ja.md) に載せていて、直すための Issue テンプレートもあります。フランス語も、
すべての文言を英語と並べて [docs/strings-fr.md](strings-fr.md) に載せています。コマンドラインは
`--lang fr` でフランス語になり、デモの選択欄は英語と日本語のままです。そのほかの言語は、
自分で作った文言の表を `strings` として渡します。
