// The demo's "Put the dice on your own page": Kazoku UI's embed panel, filled with this tray's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { formatNotation } from "./dist/index.js";
import { embedAddress, HEIGHTS, snippet, USUAL, WIDTH } from "./snippets.js";

/** `word` is the page's own words in its language. The answer takes each roll made on the page, for the code. */
export function mountPanel(word) {
  const panel = document.getElementById("embed-panel");
  const sizes = document.getElementById("embed-size");
  const choices = { ...USUAL };

  const now = () => ({
    ...choices,
    cloth: document.documentElement.dataset.cloth ?? "green",
    lang: document.documentElement.lang === "ja" ? "ja" : "en",
  });

  const refresh = () => {
    panel.setAttribute("lang", now().lang);
    document.getElementById("embed-says").textContent = word(
      `says${choices.size[0].toUpperCase()}${choices.size.slice(1)}`,
    );
    for (const button of sizes.children)
      button.setAttribute("aria-pressed", String(button.dataset.size === choices.size));
    panel.openHref = embedAddress(now(), "");
    panel.update();
  };

  for (const button of sizes.children)
    button.addEventListener("click", () => {
      choices.size = button.dataset.size;
      refresh();
    });

  panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
  /** The picture the code makes: the embed page itself, at the size chosen. */
  panel.preview = () => {
    const frame = document.createElement("iframe");
    frame.src = embedAddress(now(), "");
    frame.title = "Korokoro";
    frame.width = String(WIDTH);
    frame.height = String(HEIGHTS[choices.size]);
    frame.dataset.testid = "embed-preview";
    return frame;
  };
  panel.credits = () =>
    now().lang === "ja"
      ? "Korokoro は MIT ライセンスのオープンソースです。"
      : "Korokoro is open source under the MIT licence.";
  new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang", "data-cloth"] });
  refresh();

  return (roll) => {
    choices.notation = formatNotation(roll.spec);
    refresh();
  };
}
