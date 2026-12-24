// The code of "Put the dice on your own page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/korokoro/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/korokoro@1/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/korokoro/element/define";
const TITLES = { en: "Korokoro dice tray", ja: "コロコロのダイストレイ" };

/** The frame's width, and its height at each size of the tray, in pixels. */
export const WIDTH = 360;
export const HEIGHTS = { small: 540, medium: 1320, large: 1600 };

export const USUAL = { notation: "2d6", size: "medium", cloth: "green", lang: "en" };

/** The tray's attributes for these choices: the cloth and the language are written only when they are not the usual ones. */
export function trayAttributes({ notation, size, cloth, lang }) {
  return { notation, size, ...(cloth === "green" ? {} : { cloth }), ...(lang === "ja" ? { lang } : {}) };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress({ notation, size, cloth, lang }, base = SITE) {
  const query = { dice: notation, size, ...(lang === "ja" ? { lang } : {}), ...(cloth === "green" ? {} : { cloth }) };
  return `${base}embed/?${new URLSearchParams(query)}`;
}

const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(trayAttributes(choices))
    .map(([name, value]) => `${pad}${name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
<korokoro-roller ${Object.entries(trayAttributes(choices))
  .map(([name, value]) => `${name}="${escaped(value)}"`)
  .join(" ")}></korokoro-roller>`;

const module = (choices) => `import "${DEFINE}";

const tray = document.createElement("korokoro-roller");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  tray.setAttribute(name, value);
document.querySelector("#dice")!.append(tray);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Table() {
  return createElement("korokoro-roller", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `import "${DEFINE}";
import { createApp, h } from "vue";

createApp({
  render: () => h("korokoro-roller", {
${object(choices, "    ")}
  }),
}).mount("#dice");`;

const iframe = (choices, base) =>
  `<iframe src="${escaped(embedAddress(choices, base))}" title="${TITLES[choices.lang]}" width="${WIDTH}" height="${HEIGHTS[choices.size]}" style="border:0;max-width:100%" loading="lazy"></iframe>`;

const KINDS = { html, module, react, vue, iframe };

export const snippet = (kind, choices, base) => KINDS[kind](choices, base);
