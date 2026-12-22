# Development / 開発

The commands to build and check the package. Back to the [README](../README.md#development--開発).

パッケージをビルドして確認するコマンドです。[README](../README.md#development--開発) に戻る。

## Commands / コマンド

```sh
pnpm install
pnpm check                # format, lint, types, build, coverage, package and file sizes
pnpm lint                 # Biome formatting and lint checks
pnpm test:coverage        # Vitest coverage and minimums
pnpm test:package        # pack it, install it, and use it as published
pnpm test:cli            # the command line, as a child process
pnpm test:tray           # the demo and the documentation site, built and tapped in real browsers
pnpm test:readme         # run every example in this README against the built package
pnpm site                # build the demo into ./site
pnpm screenshots:readme  # take the README's pictures from the built demo, in light and dark
pnpm docs:site           # build the documentation site
pnpm docs:check          # type-check and run every public API and guide example
pnpm size --write        # refresh the measured entry-point sizes
```

Playwright checks the demo and docs with axe and compares desktop Chromium screenshots in the Linux image pinned in CI. The tests serve the built files through browser routes. Set `KOROKORO_TEST_PORT` to your assigned port when running in a worktree.

`pnpm check` は Biome、型チェック、ビルド、Vitest のカバレッジと配布パッケージを検証します。`pnpm test:demo` は Playwright でデモとドキュメントを確認し、axe で検査し、CI と同じ Linux の Chromium でスクリーンショットを比較します。
