# Features / 機能

Everything the package does. Back to the [README](../README.md#features--機能).

このパッケージでできることのすべてです。[README](../README.md#features--機能) に戻る。

## Everything it does / できること

- **Every die a table needs, in any mix.** Tap a die to add it: up to ten of
  d4, d6, d8, d10, d12, d20, d30 and d100, up to four kinds in one roll
  (`1d20+2d4+3`), with a bonus, and advantage or disadvantage.
  <br>**卓に必要なすべてのダイスを、自由な組み合わせで。** ダイスをタップして追加します。d4、d6、d8、d10、d12、d20、d30、d100 を10個まで、1回のロールで4種類まで（`1d20+2d4+3`）使え、修正値と、アドバンテージやディスアドバンテージも付けられます。
- **Hold and roll again.** After a roll, tap a die to hold it and roll the
  rest, as Yahtzee and Farkle do. The odds follow the dice still to roll.
  <br>**ホールドして振り直し。** 振ったあと、ダイスをタップしてホールドし、残りを振ります。Yahtzee や Farkle と同じです。確率は、これから振るダイスに合わせて変わります。
- **And any other dice, by notation.** A die of any size from 2 sides to 1000,
  Fate dice, keep or drop (`4d6dl1`), rerolls (`2d6r<3`, `2d6ro<3`) and
  exploding dice (`3d6!`), with what became of each die shown on the felt.
  <br>**ダイス表記なら、ほかのダイスも。** 2面から1000面までのどんな大きさのダイス、Fate ダイス、採用や除外（`4d6dl1`）、振り直し（`2d6r<3`、`2d6ro<3`）、爆発（`3d6!`）が使え、各ダイスがどうなったかをフェルトに表示します。
- **Dice pools.** Count successes (`6d10>=8`), with failures that take them
  away (`f=1`), dice that explode on the faces you say, compounding and
  penetrating dice, a least and a most for each die, critical marks, sorted
  dice and a label for the roll. The odds are exact for all of it.
  <br>**ダイスプール。** 成功数を数えます（`6d10>=8`）。成功を打ち消す失敗（`f=1`）、指定した面での爆発、爆発分を合算する方式や1ずつ減らす方式、各ダイスの下限と上限、クリティカルの印、並べ替え、ロールの名前も使えます。すべて正確な確率が出ます。
- **Arithmetic.** `(2d6+3)*2`, `1d20-1d4`, `floor(4d6/2)`, `max(1d20,1d20)+5`,
  worked out in exact fractions, with exact odds. And dice that all differ
  (`4d6u`).
  <br>**計算。** `(2d6+3)*2`、`1d20-1d4`、`floor(4d6/2)`、`max(1d20,1d20)+5` を分数のまま正確に計算し、確率も正確に出します。すべて異なる目が出るダイス（`4d6u`）もあります。
- **Games, with their dice and their readings.** Yahtzee, Risk, craps,
  backgammon, Catan, Farkle, chō-han (丁半), chinchirorin (チンチロリン) and
  more: 44 games in one searchable list, each read the way the game reads
  it, with the exact odds of each outcome. See [Games](../README.md#games--ゲーム).
  <br>**ゲームと、そのダイスと読み方。** Yahtzee、Risk、クラップス、バックギャモン、Catan、Farkle、丁半、チンチロリンなど、44のゲームを検索できる1つの一覧にまとめました。それぞれのゲームの読み方で出目を読み、各結果の正確な確率を示します。[ゲーム](../README.md#games--ゲーム)をご覧ください。
- **A game to play: Dice War.** Everyone rolls, the highest total scores, and a
  tie is war. Two to eight players, any of them a computer, seeded and saved
  as text, with its exact odds, and in the tray's Games. See
  [Dice War](../README.md#dice-war--ダイスウォー).
  <br>**遊べるゲーム：ダイスウォー。** 全員が振り、合計がいちばん大きい人が点を取り、同点なら戦争です。2〜8人で、どのプレイヤーもコンピューターにでき、シードで再現し、テキストで保存できます。正確な確率が分かり、トレイの「ゲーム」にあります。[ダイスウォー](../README.md#dice-war--ダイスウォー)をご覧ください。
- **Several rolls in one tap.** `6#4d6dl1` is six ability scores at once, with
  the highest, the lowest and the sum.
  <br>**一回のタップで何回も。** `6#4d6dl1` は能力値6個を一度に振り、最大、最小、合計も示します。
- **Dice of your own.** A die with any faces you like, words or numbers
  (`d[Yes,No,Maybe]`), and sets of dice saved by name on the device and shared
  by a link.
  <br>**自分だけのダイス。** 言葉でも数字でも、好きな面を持つダイス（`d[Yes,No,Maybe]`）を作れます。ダイスのセットは名前を付けて端末に保存し、リンクで共有できます。
- **Loaded dice, honestly marked, and a fairness test.** A die weighted to
  order (`d6{6:3}`) that says so everywhere it appears, and a chi-square test
  that tells you whether a die, ours or a real one, looks fair.
  <br>**正直に印を付けたイカサマダイスと、公平さの検定。** 好きなように重みを付けたダイス（`d6{6:3}`）は、表示されるすべての場所でそうと示します。カイ二乗検定で、このパッケージのダイスでも実物のダイスでも、公平らしいかを調べられます。
- **Fair by construction.** Rolls come from `crypto.getRandomValues`, turned
  into faces by rejection sampling, so no face is favoured by a modulo.
  <br>**仕組みからして公平。** `crypto.getRandomValues` の値を、棄却サンプリングで出目に変換します。そのため、剰余のせいで特定の面が出やすくなることはありません。
- **Reproducible when asked.** A seeded mode throws the same dice for the same
  seed on every device, so a table can check a roll.
  <br>**必要なら再現できます。** シードモードでは、同じシードならどの端末でも同じ出目になるので、卓の全員がロールを確かめられます。
- **Exact odds.** Each total's chance is worked out, never simulated: the
  chance to meet a target, the average, the spread and how lucky a throw was.
  <br>**正確な確率。** 各合計の確率はシミュレーションではなく計算します。目標以上になる確率、平均、ばらつき、そのロールの運のよさが分かります。
- **History and stats.** Up to 500 rolls kept on the device: luck, hot and cold
  streaks, matching dice, natural 20s and 1s, each face's count with a
  fairness test, and your totals drawn against the odds.
  <br>**履歴と統計。** 端末に500回分まで残します。運、好調と不調の連続、ゾロ目、20と1の目、各面の回数と公平さの検定、確率と比べた合計のグラフがあります。
- **Shareable.** Any roll becomes a link that shows exactly what was thrown.
  <br>**共有。** どのロールも、何が出たかをそのまま示すリンクになります。
- **A command line.** `koro 2d20kh1+5` in a terminal on Linux, macOS or
  Windows, with the odds, the games, JSON and CSV. See
  [The command line](../README.md#the-command-line--コマンドライン).
  <br>**コマンドライン。** Linux、macOS、Windows のターミナルで `koro 2d20kh1+5` のように使えます。確率、ゲーム、JSON、CSV にも対応しています。[コマンドライン](../README.md#the-command-line--コマンドライン)をご覧ください。
- **Export.** A history as CSV for a spreadsheet, JSON that reads back in, or
  plain text.
  <br>**書き出し。** 履歴は、表計算ソフト向けの CSV、読み込み直せる JSON、普通のテキストにできます。
- **Made for a phone.** One thumb does everything: every control is at least
  44px, nothing needs a hover or a long press, and nothing moves when the dice
  land. English, Japanese and French.
  <br>**スマートフォン向け。** 片手の親指ですべて操作できます。操作部品はすべて 44px 以上で、マウスを重ねる操作や長押しは必要なく、ダイスが止まるときに画面がずれません。英語、日本語、フランス語に対応しています。
- **It feels like dice.** Tap anywhere on the felt or press Space. The dice
  tumble for about half a second and land, with the sound of real dice and a
  mute button. Light and dark, and themeable. Under reduced motion there is no
  tumble and the sound starts off.
  <br>**ダイスらしい手ざわり。** フェルトのどこかをタップするか、スペースキーを押します。ダイスは0.5秒ほど転がって止まり、本物のダイスの音がします。消音ボタンがあります。ライトとダークに対応し、色も変えられます。動きを減らす設定では、転がる動きはなく、音も最初はオフです。
