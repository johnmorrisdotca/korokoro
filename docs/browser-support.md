# Browser support / 対応ブラウザ

Where the package runs. Back to the [README](../README.md#browser-support--対応ブラウザ).

このパッケージが動く環境です。[README](../README.md#browser-support--対応ブラウザ) に戻る。

## Browser support / 対応ブラウザ

Any browser from the last few years: it needs ES2020 with `BigInt`,
`crypto.getRandomValues` and CSS `color-mix` (Chrome and Edge 111, Firefox
113, Safari 16.2). The sound needs the Web Audio API and AAC decoding, which
those browsers have; without them the tray is silent or plays its own knock.
It is tested in Chromium and in WebKit, Safari's engine, at phone size with
touch. The core also runs in Node 22 and later, Deno and Bun.

ここ数年のブラウザなら使えます。ES2020 の `BigInt`、`crypto.getRandomValues`、
CSS の `color-mix` が必要です（Chrome と Edge 111、Firefox 113、Safari 16.2）。
音には Web Audio API と AAC の再生が必要で、これらのブラウザは対応しています。対応していない場合、
トレイは音を鳴らさないか、自分で作る短い音を鳴らします。Chromium と、Safari のエンジンである WebKit で、
スマートフォンの大きさとタッチ操作でテストしています。中心部分は Node 22 以降、Deno、Bun でも動きます。
