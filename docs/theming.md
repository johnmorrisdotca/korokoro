# Theming / 見た目の変更

The colours of the tray. Back to the [README](../README.md#theming--見た目の変更).

トレイの色です。[README](../README.md#theming--見た目の変更) に戻る。

## Theming / 見た目の変更

Every colour is a CSS variable on `.kk-root`. Pass them as `theme`, which sets
them on the tray itself and so wins in light and dark alike:

色はすべて `.kk-root` の CSS 変数です。`theme` として渡すと、トレイ自体に設定されるので、
ライトとダークのどちらでも優先されます。

```js no-check
mountRoller(el, { theme: { "--kk-felt": "#23405a", "--kk-felt-deep": "#162a3c", "--kk-accent": "#d4a017" } });
```

`--kk-surface`, `--kk-ink`, `--kk-muted`, `--kk-rule`, `--kk-felt`,
`--kk-felt-deep`, `--kk-felt-ink`, `--kk-accent`, `--kk-accent-ink`,
`--kk-good`, `--kk-bad`, `--kk-die`, `--kk-die-edge`, `--kk-die-ink`,
`--kk-pip-one`, `--kk-radius`, `--kk-font`.
