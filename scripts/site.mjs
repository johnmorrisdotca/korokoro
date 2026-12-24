// Builds the static demo for GitHub Pages into ./site: the page plus the compiled library.
// The page's header, footer and language chooser are the family's, from Kazoku UI.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
cpSync(familyCssPath(), "site/family.css");

const id = "korokoro";
const ALT = "Korokoro: a d4, a d6, a d12 and a d20, thrown, drawn as SVG.";
const HEADER = {
  en: {
    name: "Korokoro コロコロ",
    what: "Dice roller",
    description: "Roll by tapping or by notation, with exact odds.",
  },
  ja: {
    name: "コロコロ Korokoro",
    what: "ダイスローラー",
    description: "タップや表記でダイスを振り、確率を調べられます。",
  },
};
const BUILDER_HEADER = {
  en: { name: "Korokoro コロコロ", what: "Embed builder", description: "Choose dice and copy the code for your page." },
  ja: {
    name: "コロコロ Korokoro",
    what: "埋め込みコードの作成",
    description: "ダイスを選んで、ページに入れるコードをコピーできます。",
  },
};
const API_HEADER = {
  en: {
    name: "Korokoro コロコロ",
    what: "API reference",
    description: "Every export of the Korokoro package, made from the source.",
  },
  ja: {
    name: "コロコロ Korokoro",
    what: "API リファレンス（英語）",
    description: "パッケージのすべてのエクスポートを、ソースから作っています。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Korokoro draws its own dice (MIT). The dice sounds are from Kenney's Casino Audio (CC0)."],
      ja: ["ダイスの絵は Korokoro のために描いたものです（MIT）。音は Kenney の Casino Audio（CC0）です。"],
    },
    { href: "https://github.com/johnmorrisdotca/korokoro/blob/main/SOUNDS.md" },
  );
const PARTS_SCRIPTS = `<script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;
const filled = (page, frame) => page.replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frame[key]);
const parts = {
  "<!-- family:header -->": familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
      { href: "builder.html", say: "pageBuilder" },
    ],
  }),
  "<!-- family:unreviewed -->": familyUnreviewed({ id }),
  "<!-- family:footer -->": familyFooter({ id }),
  "/* family:script */": FAMILY_SCRIPT,
  "<!-- family:thumbnail -->": thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
};
let page = readFileSync("demo/index.html", "utf8");
for (const [mark, part] of Object.entries(parts)) {
  if (!page.includes(mark)) throw new Error(`demo/index.html has no ${mark}`);
  page = page.replace(mark, () => part);
}
writeFileSync("site/index.html", filled(page, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference is made by `pnpm docs:site` into site/docs/api; the README and every package of the family link `api.html`.
writeFileSync(
  "site/api.html",
  filled(readFileSync("demo/api.html", "utf8"), { header: pageHeaderHtml(API_HEADER), credits: credits() }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Korokoro コロコロ — Dice roller with notation and exact odds · Embed builder",
    description: "Choose dice, try a roll and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync(
  "site/builder.html",
  filled(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() },
  ),
);

// The embed page carries the small credit line.
writeFileSync(
  "site/embed/index.html",
  filled(readFileSync("site/embed/index.html", "utf8"), {
    credits: pageCreditsHtml(
      { en: ["Dice from the Korokoro package (MIT)."], ja: ["Korokoro パッケージのダイスです（MIT）。"] },
      { href: "https://johnmorrisdotca.github.io/korokoro/", embed: true },
    ),
  }),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// "Put the dice on your own page": Kazoku UI's embed panel, filled with this package's choices and code.
await bundle({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  external: ["./dist/*"],
});
