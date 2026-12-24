// Every way of using the package that the guides show, run against the package as npm packs it: the files in examples/ are copied beside a copy of the packed package
// (.usage/node_modules/@johnmorrisdotca/korokoro) and each one is built, type-checked or run, and the ones with a page are opened in a browser, which must show the dice tray. The guides must hold
// these files' text, word for word, so what a reader copies is what was tested.
// `pnpm test:usage` (builds the package and the site first). One browser, one page at a time.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, relative } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { SOFTWARE_GL_ARGS } from "@johnmorrisdotca/kazoku-ui/testing";
import { chromium } from "@playwright/test";
import { build as esbuild } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts) => join(root, ...parts);
const usage = at(".usage");
const NAME = "@johnmorrisdotca/korokoro";
const require = createRequire(import.meta.url);

/** Run a program and, if it fails, say what it printed. */
const sh = (program, args, cwd) => {
  try {
    return execFileSync(program, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    throw new Error(`${program} ${args.join(" ")} failed:\n${error.stdout ?? ""}${error.stderr ?? ""}`);
  }
};

const only = process.argv.slice(2);
const results = [];
const failures = [];
const step = async (name, run) => {
  if (only.length > 0 && !only.includes(name)) return;
  const started = Date.now();
  try {
    await run();
    results.push(`ok   ${name} (${((Date.now() - started) / 1000).toFixed(1)} s)`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`);
    results.push(`FAIL ${name}`);
  }
  console.log(results[results.length - 1]);
};

// 1. The package as npm packs it, installed beside the examples.
rmSync(usage, { recursive: true, force: true });
mkdirSync(usage, { recursive: true });
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", usage], {
    cwd: root,
    encoding: "utf8",
  }),
);
const tarball = join(usage, packed[0].filename);
const installed = join(usage, "node_modules", "@johnmorrisdotca", "korokoro");
mkdirSync(installed, { recursive: true });
execFileSync("tar", ["-xzf", tarball, "-C", installed, "--strip-components=1"]);
cpSync(at("examples"), join(usage, "examples"), { recursive: true });
const examples = (name) => join(usage, "examples", name);

// 2. A page that is a folder of built files, served to the browser without a port.
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};
const serve = async (page, origin, folder, prefix = "") => {
  await page.route(`${origin}${prefix}/**`, (route) => {
    const pathname = new URL(route.request().url()).pathname.slice(prefix.length);
    const file = join(folder, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? "application/octet-stream" });
  });
};

let browser;
const opened = async (run) => {
  browser ??= await chromium.launch({ args: SOFTWARE_GL_ARGS });
  const context = await browser.newContext({ viewport: { width: 800, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  try {
    await run(page, errors);
  } finally {
    await context.close();
  }
  if (errors.length > 0) throw new Error(`the page reported errors:\n${errors.join("\n")}`);
};

/** The tray is drawn, and a tap on its felt rolls the two dice the example names. */
const seesTray = async (scope) => {
  const felt = scope.locator('[data-testid="kk-tray"]');
  await felt.waitFor({ timeout: 60_000 });
  await felt.click({ position: { x: 10, y: 10 } });
  await scope.locator('[data-testid="kk-die"]').nth(1).waitFor();
  const dice = await scope.locator('[data-testid="kk-die"]').count();
  if (dice !== 2) throw new Error(`two dice were expected: ${dice}`);
};

/** A CDN's answer: a file of the installed package, under the address the page asks for. */
const cdn = async (page, host, base) => {
  await page.route(`${host}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = pathname.startsWith(base) ? join(installed, pathname.slice(base.length)) : "";
    if (file === "" || !existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: "text/javascript" });
  });
};
const showPage = async (page, file) => {
  await page.route("https://page.test/**", (route) =>
    route.fulfill({ body: readFileSync(join(examples(""), file), "utf8"), contentType: "text/html" }),
  );
  await page.goto("https://page.test/");
};

await step("node", () => {
  const out = execFileSync(process.execPath, [join(examples("node"), "server.mjs")], {
    cwd: usage,
    encoding: "utf8",
  }).trim();
  if (out !== "10") throw new Error(`unexpected output: ${out}`);
});

await step("typescript", async () => {
  writeFileSync(
    join(examples("typescript"), "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        noEmit: true,
        lib: ["es2023", "dom", "dom.iterable"],
        types: [],
        skipLibCheck: true,
      },
      include: ["index.ts"],
    }),
  );
  sh(
    process.execPath,
    [require.resolve("typescript/bin/tsc"), "-p", join(examples("typescript"), "tsconfig.json")],
    usage,
  );
  // The same file, run: its types erased, it is plain JavaScript to Node.
  const out = join(usage, "out", "typescript.mjs");
  await esbuild({
    entryPoints: [join(examples("typescript"), "index.ts")],
    outfile: out,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  const run = execFileSync(process.execPath, [out], {
    cwd: usage,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (run !== "2 true\n") throw new Error(`unexpected output: ${run}`);
});

await step("cdn-jsdelivr", () =>
  opened(async (page) => {
    await cdn(page, "https://cdn.jsdelivr.net", "/npm/@johnmorrisdotca/korokoro@1/");
    await showPage(page, "cdn-jsdelivr.html");
    await seesTray(page);
  }),
);

await step("iframe", () => {
  if (!existsSync(at("site", "embed", "index.html")))
    throw new Error("site/ is not built: `pnpm test:usage` builds it");
  return opened(async (page) => {
    await serve(page, "https://johnmorrisdotca.github.io", at("site"), "/korokoro");
    await showPage(page, "iframe.html");
    await seesTray(page.frameLocator("iframe"));
  });
});

// The bundlers and frameworks: built, then opened.
const { build: viteBuild } = await import("vite");
const viteApp = async (name, plugins = [], configFile = false) => {
  const dir = examples(name);
  const out = join(usage, "out", name);
  await viteBuild({
    root: dir,
    plugins,
    logLevel: "warn",
    build: { outDir: out, emptyOutDir: true },
    base: "./",
    configFile,
  });
  await opened(async (page) => {
    await serve(page, "https://app.test", out);
    await page.goto("https://app.test/");
    await seesTray(page);
  });
};

await step("vite", () => viteApp("vite"));
await step("react", async () => {
  writeFileSync(
    join(examples("react"), "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "esnext",
        moduleResolution: "bundler",
        jsx: "react-jsx",
        strict: true,
        noEmit: true,
        lib: ["es2023", "dom", "dom.iterable"],
        skipLibCheck: true,
      },
      include: ["*.tsx"],
    }),
  );
  sh(process.execPath, [require.resolve("typescript/bin/tsc"), "-p", join(examples("react"), "tsconfig.json")], usage);
  await viteApp("react");
});
await step("vue", () => viteApp("vue"));

await browser?.close();

// 3. The guides hold what was tested, word for word.
const everything = only.length === 0;
const guide = (name) => [`docs/guides/${name}.md`, `docs/guides/ja/${name}.md`];
const FILES = Object.fromEntries(
  [
    "cdn-jsdelivr.html",
    "iframe.html",
    "vite/index.html",
    "vite/main.ts",
    "react/Table.tsx",
    "react/main.tsx",
    "vue/main.ts",
    "typescript/index.ts",
    "node/server.mjs",
  ].map((file) => [file, guide("use-in-your-project")]),
);
const normal = (text) => text.replace(/\r\n/g, "\n").trim();
for (const [file, places] of everything ? Object.entries(FILES) : []) {
  const code = normal(readFileSync(at("examples", file), "utf8"));
  for (const place of places) {
    if (!normal(readFileSync(at(place), "utf8")).includes(code))
      failures.push(`${place} does not hold examples/${file} word for word`);
  }
}
const unlisted = (folder) =>
  readdirSync(at("examples", folder), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? unlisted(join(folder, entry.name))
      : [relative("", join(folder, entry.name)).split("\\").join("/")],
  );
const known = new Set([...Object.keys(FILES), "react/index.html", "vue/index.html"]);
for (const file of everything ? unlisted("") : [])
  if (!known.has(file))
    failures.push(`examples/${file} is not listed in scripts/check-usage.mjs: say where the guides show it`);

console.log(
  failures.length === 0
    ? `\nusage ok: ${results.length} ways to use ${NAME}`
    : `\n${failures.length} failure${failures.length === 1 ? "" : "s"}:\n- ${failures.join("\n- ")}`,
);
if (failures.length > 0) process.exit(1);
