# Code style

How the code of every package in the family is written, and why. The original
is in
[kazoku-ui](https://github.com/johnmorrisdotca/kazoku-ui/blob/main/templates/CODE-STYLE.md).
It is copied unchanged into each package, and some packages check their copy
with `family.test.js`. `pnpm check` checks most of the rules; the others are
for the person who reviews a pull request.

## Formatting: Biome

- **Biome formats and lints**, with shared settings that a package's own
  `biome.json` extends, adding only what the package needs, usually nothing.
  The shared preset is `@johnmorrisdotca/kazoku-ui/biome.json`; many packages
  also extend `scripts/biome-family.json`. Where formatting is on, `pnpm lint`
  fails on an unformatted file and `pnpm format` formats and applies the safe
  fixes.
- **The style**: two spaces, double quotes, semicolons, trailing commas, sorted
  imports, and 120 columns in `scripts/biome-family.json` (140 in the preset
  alone). One statement per line, one variable per declaration.
- **What is not formatted**: Markdown, HTML, YAML, generated data
  (`*.data.ts`), the documentation folder, and shared files whose original has
  not been formatted yet. The shared settings list them, so a package does not
  need its own exceptions.
- **A commit that only reformats** is listed in `.git-blame-ignore-revs`, so
  `git blame` and GitHub skip it and still show who wrote each line.
- **Why Biome and not ESLint with Prettier**: one tool and one settings file
  instead of five development dependencies and two settings files per package,
  the same output as Prettier, and built-in lists of browser and Node globals.
  Biome is less thorough than typescript-eslint on rules that need types. The
  TypeScript compiler covers those, as described below.

## Lint rules beyond Biome's recommended set

They are in `scripts/biome-family.json`. Each one prevents a common mistake or
makes the code easier to read:

- `noFloatingPromises`, `noMisusedPromises`: a promise that is not awaited.
- `useExhaustiveSwitchCases`: a `switch` over a union that misses a member.
- `noUnusedImports`, `noUnusedVariables`: code that does nothing.
- `noParameterAssign`: a parameter keeps the value that was passed in. A value
  that changes gets its own name (`let current = options`).
- `noShadowRestrictedNames`: no local `escape`, `name` or `undefined` that hides
  the global with that name. Use a more specific name: `escapeXml`.
- `useConst`, `useSingleVarDeclarator`, `useTemplate`, `useImportType`,
  `useExportType`, `useNodejsImportProtocol`, `noUselessElse`: one way to write
  each thing.

`noNonNullAssertion` is off, because reading a grid with `!` after a bounds
check is safe. `noDescendingSpecificity` is off, because reordering CSS can
change how a page looks.

## TypeScript

- **Every package** uses `strict`, `target` ES2022,
  `noFallthroughCasesInSwitch`, `noImplicitOverride` and `verbatimModuleSyntax`.
- **`noUncheckedIndexedAccess`** is turned on one package at a time, until every
  package has it. With it, the type of `grid[i]` includes `undefined`. In grid
  code, use one accessor that throws on a bad index instead of a `!` on every
  read.
- **Input from outside is `unknown` until it is checked.** Read a saved game, a
  code or anything else from `JSON.parse` as `JSON.parse(text) as unknown`, and
  narrow it with a type guard. Never use it as `any`.
- **Do not use `any`.** Where a type cannot be written, explain why in a comment
  beside it.

## Size: 500 lines of code per file

In packages that have `scripts/check-size.mjs`, `pnpm check` runs it, and it fails if a source file under
`src/` has more than 500 lines of code. Blank lines and comments do not count,
and neither do tests and `*.data.ts` files.

When a file reaches the limit, split it by purpose: rules, drawing, player,
text. Do not delete comments or compress lines to stay under the limit. It is
there to find files that do too much, and shorter lines do not change that. Put
data, such as a word list or a set of levels, in its own `*.data.ts` file.

## Constants and names

- **A number that means something has a name**: a measurement of the drawing
  (`PITCH`, `MARGIN`), a limit (`MAX_DICE`), a time (`COPIED_MESSAGE_MS`). The
  name says what it measures. If it is not obvious where the value comes from,
  explain it in a comment (`the pitch times √3/2, rounded`).
- **One meaning, one constant.** Two numbers that happen to be equal but mean
  different things are two constants.
- **Text that a user reads is in the package's strings table**, in English and
  Japanese, not in the code that shows it.
- **A stylesheet is a constant**, with one rule per line, joined once. Do not
  build one long string again on every render.
- **Compare domain values with their constants or union types**, not with a
  string literal typed again.

## Don't repeat yourself

- **Inside a package**, each job has one function: one XML escape, one random
  source, one way to read an attribute. With two copies, sooner or later a bug
  is fixed in only one of them.
- **Across packages**, code that every package needs is a **family file**. The
  original is kept in one repository (kazoku-ui's `templates/`, or
  `johnmorrisdotca/.github` for the community files). It is copied byte for byte
  into each package, and a test or a script compares the copy with it. Change
  the original and copy it out again; never edit the copy in a package.
- **No runtime dependencies.** Every package promises that it has none. A shared
  runtime package would break that promise, tie the releases of all packages
  together, and allow a page to load two versions of it. A copied file costs a
  few hundred bytes and avoids all three.
- **Never change the numbers that a seeded generator returns.** Saved games,
  daily puzzles and fixed levels depend on them. Before you merge two
  generators, add a test with the sequence that each one returns, and keep every
  tested sequence.

## Comments

- Every export has a TSDoc summary, its parameters, its return value and an
  example that imports the package. The documentation site is built from these
  comments, and `docs-site.test.js` checks them.
- Inside a function, a comment explains what the code cannot show: a constraint,
  a reason, where a number comes from. It does not repeat what the next line
  does.

## Changing code safely

- **A refactor does not change the output.** When you restructure code that
  draws, deals or scores, compare the output before and after, byte for byte (a
  hash of every board, every material, every seed), and say so in the commit
  message.
- **Readable code adds some bytes.** The packages contain the compiler's output
  without minification, so names and small functions add a little to the size.
  When the size changes, record it with `pnpm size --write` and keep the
  README's badge correct.
- **One change per commit**: formatting, lint fixes, a rule and a refactor are
  separate commits, so that each one can be reviewed and the formatting skipped.
