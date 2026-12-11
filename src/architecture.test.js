import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { fullReadme } from "../scripts/full-readme.mjs";

/** The Architecture tree (docs/architecture.md, which the README links) names every source file, and nothing that is not one, so it cannot fall behind the code. */
describe("the README's Architecture", () => {
  it("names exactly the files under src/", () => {
    const readme = fullReadme();
    const section = readme.slice(readme.indexOf("## Architecture"));
    const tree = section.slice(section.indexOf("```text"), section.indexOf("```", section.indexOf("```text") + 7));
    const named = [...tree.matchAll(/[├└]── ([\w.-]+\.(?:ts|tsx|js|mjs))\b/g)].map((match) => match[1]).sort();
    const files = readdirSync("src", { recursive: true })
      .filter((path) => /\.(ts|tsx|js|mjs)$/.test(path) && !/\.(test|fixture)\./.test(path))
      .map((path) => path.split(/[\\/]/).at(-1))
      .sort();
    expect(named).toEqual(files);
  });
});

it("keeps TypeScript checking on and documents any intentional type error", () => {
  for (const path of readdirSync("src", { recursive: true }).filter((file) => /\.tsx?$/.test(file))) {
    const code = readFileSync(join("src", path), "utf8");
    expect(code, path).not.toMatch(/(?:\/\/|\/\*+)\s*@ts-nocheck\b/);
    for (const [, explanation] of code.matchAll(/(?:\/\/|\/\*+)\s*@ts-expect-error([^\r\n*]*)/g)) {
      expect(explanation.replace(/^\s*:?\s*/, "").trim().length, path).toBeGreaterThanOrEqual(3);
    }
  }
});
