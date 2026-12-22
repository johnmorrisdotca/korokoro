# Sound / 音

The sounds of the tray. Back to the [README](../README.md#sound--音).

トレイの音です。[README](../README.md#sound--音) に戻る。

## Sound / 音

The tray plays a shake while the dice tumble and a knock as each lands, from
recordings of real dice. Ten dice landing are five knocks, not ten.

トレイは、ダイスが転がる間は振る音を、止まるときは当たる音を鳴らします。音は本物のダイスの
録音です。10個のダイスが止まるときの音は、10回ではなく5回です。

- It starts with the sound on, or off where the device asks for reduced
  motion. The speaker button on the felt mutes it, and the choice is
  remembered on the device.
  <br>音は最初はオンです。端末が動きを減らす設定の場合はオフで始まります。フェルトのスピーカーのボタンで消音でき、選んだ状態は端末に記憶します。
- The recordings (36 kB) are fetched the first time a roll needs them and not
  before: a muted tray, or one mounted with `sound: false`, never downloads
  them. If they cannot be fetched or decoded, the tray plays a short knock it
  makes itself.
  <br>録音（36 kB）は、ロールで初めて必要になったときだけ取得します。消音したトレイや、`sound: false` で取り付けたトレイは、ダウンロードしません。取得やデコードができない場合は、代わりにトレイ自身が作る短い音を鳴らします。
- A browser only lets a page make sound after somebody has touched it, so a
  roll started by code before any tap is silent.
  <br>ブラウザは、人がページに触れたあとでしか音を鳴らせないので、タップの前にコードから始めたロールは無音です。
- Nothing throws where there is no audio, as on a server or in a test.
  <br>サーバーやテストのように音が使えない場所でも、エラーにはなりません。

```ts no-check
mountRoller(el, { sound: false });                       // silent, no button
mountRoller(el, { playSound: ({ dice }) => myClack(dice) });  // your own sound
```

Dice sounds from Kenney's Casino Audio, CC0, [kenney.nl](https://kenney.nl/assets/casino-audio).
[SOUNDS.md](../SOUNDS.md) names the files and what was done to them.

ダイスの音は Kenney の Casino Audio で、CC0 です（[kenney.nl](https://kenney.nl/assets/casino-audio)）。
[SOUNDS.md](../SOUNDS.md) に、ファイル名と加工の内容があります。
