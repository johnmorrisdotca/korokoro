# Limits / 制限

Every limit of the notation and the history. Back to the [README](../README.md#limits--制限).

ダイス表記と履歴のすべての制限です。[README](../README.md#limits--制限) に戻る。

## Limits / 制限

All of these are exported constants, and the notation refuses anything past
them by name.

これらはすべて公開している定数で、ダイス表記は、これを超える指定は、どの部分かを示して
受け付けません。

| Limit / 制限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Dice in one roll<br>1回のロールのダイス | 1 to 10<br>1〜10個 | `MIN_DICE`, `MAX_DICE` |
| Dice in one roll, asked for from code<br>コードから指定する1回のロールのダイス | up to 100, all plain<br>100個まで（すべて普通のダイス） | `MAX_DICE_BY_CODE` |
| Sides of dice that all differ<br>すべて異なる目が出るダイスの面数 | 100 | `MAX_UNIQUE_SIDES` |
| A number in a formula<br>式の中の数 | 9999 | `MAX_MATH_NUMBER` |
| The span of a formula's totals<br>式の合計の幅 | 1,000,000 | `MAX_MATH_TOTALS` |
| Kinds of dice in one roll<br>1回のロールのダイスの種類 | 4 | `MAX_GROUPS` |
| Rerolls until clear, for each die<br>なくなるまで振り直す回数（ダイスごと） | 10 | `MAX_REROLLS` |
| Faces of a custom die<br>カスタムダイスの面数 | 2 to 20<br>2〜20 | `MAX_FACES` |
| Characters in a custom face<br>カスタムの面の文字数 | 16 | `MAX_LABEL` |
| A custom face's value<br>カスタムの面の数値 | −9999 to 9999<br>−9999〜9999 | `MAX_FACE_VALUE` |
| A loaded die<br>イカサマダイス | up to 100 sides, weights 0 to 99<br>100面まで、重みは 0〜99 | `MAX_LOADED_SIDES`, `MAX_WEIGHT` |
| Sets kept on a device<br>端末に保存するセット | 50, names up to 40 characters<br>50個、名前は40文字まで | `MAX_SETS`, `MAX_SET_NAME` |
| Sides of a die<br>ダイスの面数 | 2 to 1000, or `F`<br>2〜1000、または `F` | `MIN_SIDES`, `MAX_SIDES` |
| Bonus<br>修正値 | −99 to +99<br>−99〜+99 | `MAX_MODIFIER` |
| Explosions for each die<br>爆発（ダイスごと） | 10 more dice<br>追加で10個まで | `MAX_EXPLOSIONS` |
| Largest die that may explode<br>爆発できる最大のダイス | d100 | `MAX_EXPLODING_SIDES` |
| Times a roll is thrown in one go<br>一度に振る回数 | 1 to 100 (1 to 10 in the tray)<br>1〜100（トレイでは 1〜10） | `MAX_TIMES` |
| A roll's label<br>ロールの名前 | 40 characters<br>40文字 | `MAX_ROLL_LABEL` |
| Rolls kept in a history<br>履歴に残すロール | 500 | `HISTORY_LIMIT` |
| Length of notation read<br>読み取るダイス表記の長さ | 400 characters<br>400文字 |  |

### More than ten dice / 10個より多いダイス

The tray and typed notation stop at ten dice: that is what fits a felt, and
what a table throws. Code may ask for up to a hundred:

トレイと入力したダイス表記は10個までです。フェルトに収まり、卓で実際に振る数だからです。
コードからは100個まで指定できます。

```ts no-check
const volley = parseNotation("40d6", { maxDice: 100 })!;         // null without the option
normalizeSpec({ count: 40, sides: 6 }, { maxDice: 100 }).count;  // 40; 10 without it
roll(volley, seededSource("table"), { maxDice: 100 }).faces.length;  // 40; 10 without it
expectedTotal(volley);            // 140
chanceAtLeast(volley, 150);       // 0.1902
exactCounts(volley)!.outcomes;    // 6 to the 40th, a whole number of 32 digits
```

The one option, `maxDice`, is the same on all three, and on `rollMany`. Each
stops at ten without it, as it always has: `roll({ count: 50, sides: 6 })`
throws ten dice. `roll`'s third argument is the time of the roll, as before,
or `{ at, maxDice }`. On the command line it is `--max-dice 100`.

オプション `maxDice` は、この三つと `rollMany` で共通です。指定しなければ、
これまでどおりどれも10個までで、`roll({ count: 50, sides: 6 })` が振るのは10個です。
`roll` の三つ目の引数は、これまでどおりロールの時刻か、`{ at, maxDice }` です。
コマンドラインでは `--max-dice 100` を使います。

Past ten, every kind has to be plain dice: fair numbered or Fate dice, all
added or one kept (`100d20kh1`), which is where the odds stay exact and quick
however many there are. Anything else past ten is refused by name.

10個を超える場合は、すべての種類が普通のダイスである必要があります。公平な数字のダイスか
Fate ダイスで、すべて足すか、1個を採用します（`100d20kh1`）。この範囲なら、何個でも確率を
正確にすばやく計算できます。そのほかの指定で10個を超えるものは、どの部分かを示して受け付けません。
