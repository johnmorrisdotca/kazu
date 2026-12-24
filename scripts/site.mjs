// Builds the static demo for GitHub Pages into ./site: the pages, put together from Kazoku UI's shared header, footer and
// stylesheet and this package's own pages, with Kazu's own stylesheets, the pages' scripts and the compiled library.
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

import { findKazuPuzzles } from "../dist/index.js";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "kazu";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='72' font-size='64' text-anchor='middle' fill='%23f3efe4'%3E数%3C/text%3E%3C/svg%3E";

const uses = [
  `import { generateKazu, checkKazu } from "@johnmorrisdotca/kazu";`,
  `const puzzle = generateKazu("sum-cages", 9, "medium", 42)  // { givens, solution, … }, the same in every browser`,
  `checkKazu("sum-cages", 9, puzzle.givens, answer)  // { ok: true }, in O(cells)`,
  `countKazuSolutions("number-place", 9, givens)  // 1`,
  `hintKazu("towers", 5, givens, entries)  // { cell, value, why: "only-place", group: { type: "row", index: 2 } }`,
  `drawKazu("jigsaw", 7, givens, { entries, selected: 10 })  // the grid as SVG text`,
  `mountKazu(element, { kind: "towers", size: 5, givens, hints: "show" })  // a board to play, by touch, mouse and keyboard`,
  `<kazu-board kind="diagonal" size="9" level="hard" seed="7"></kazu-board>`,
];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Kazu: a Sudoku, a Killer Sudoku, a Futoshiki and a Skyscrapers puzzle, each part filled in.";

const headerOf = (what, whatJa) => ({
  en: {
    name: "Kazu 数",
    what,
    description: `${what}: a number puzzle to play in your browser, with exactly one answer.`,
  },
  ja: {
    name: "数 Kazu",
    what: whatJa,
    description: `${whatJa}。ブラウザーで遊べて、どの問題も答えは一つだけです。`,
  },
});
const names = Object.fromEntries(findKazuPuzzles("").map((puzzle) => [puzzle.id, puzzle]));
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Every puzzle is made by the package itself (MIT); no published puzzle grids are used."],
      ja: ["どの問題もこのパッケージ（MITライセンス）で作っています。ほかで公開された問題は使っていません。"],
    },
    { href: "https://github.com/johnmorrisdotca/kazu/blob/main/LICENSE" },
  );
// The panel is written once, in the first page; the twelve puzzle pages carry the same section.
const panel = /<section class="more" aria-labelledby="embed-title">[\s\S]*?<\/section>/.exec(
  readFileSync("demo/index.html", "utf8"),
)[0];
const scripts = `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;
const panelScripts = `${scripts}
    <script type="module" src="embed-panel.js"></script>`;

// A page is its file in demo/, with each <!-- family:key -->, <!--family-key--> and <!--frame:key--> replaced by the text given for it.
const filled = (file, parts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!--(?: ?family:|family-)([A-Za-z]+) ?-->/g, (_match, key) => parts[key])
    .replace(/<!--frame:([a-z]+)-->/g, (_match, key) => parts[`frame-${key}`]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}

:root { --muted: #646860; }
:where(aside, .masyu-intro, .yajilin-intro) :is(button, input, select) { background-color: var(--surface); }
kazoku-page-header { margin-bottom: 12px; }
.embed-options { display: grid; gap: 8px; }
.embed-options .fam-row { gap: 8px 14px; }
.embed-options fieldset { min-inline-size: 0; margin: 0; }
.embed-seed { width: 9rem; }
`,
);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync(
  "site/index.html",
  filled("index.html", {
    head: familyHead({
      id,
      title: "Kazu 数 — Sudoku and grid number puzzles",
      description:
        "Play six number puzzles in your browser: Sudoku (4×4 to a 25×25 Colossus), Jigsaw, Diagonal and Killer Sudoku, Futoshiki and Skyscrapers. Pencil marks, hints that say why, undo and a clock. Free and open source, in English and Japanese.",
      ogTitle: "Kazu 数 — Sudoku and grid number puzzles",
      ogDescription: "Sudoku, Killer Sudoku, Futoshiki, Skyscrapers and more. Every puzzle has exactly one answer.",
    }),
    thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
    icon: ICON,
    header: familyHeader({
      id,
      links: [
        { href: "docs/index.html", say: "pageDocs" },
        { href: "api.html", say: "pageApi" },
      ],
    }),
    unreviewed: familyUnreviewed({ id }),
    uses: uses.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join("\n          "),
    footer: familyFooter({ id }),
    script: panelScripts,
    "frame-header": pageHeaderHtml(headerOf("Sudoku and grid number puzzles", "ナンプレなどの数字パズル")),
    "frame-credits": credits(),
  }),
);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Kazu",
    icon: ICON,
    header: pageHeaderHtml({
      en: {
        name: "Kazu 数",
        what: "API reference",
        description: "Every export of the Kazu package, with its signature and its documentation.",
      },
      ja: {
        name: "数 Kazu",
        what: "APIリファレンス",
        description: "Kazu パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
      },
    }),
    credits: credits(),
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

for (const game of [
  "shikaku",
  "hitori",
  "nurikabe",
  "akari",
  "juosan",
  "loop",
  "masyu",
  "yajilin",
  "ripple",
  "cross-sums",
  "regions",
  "heyawake",
]) {
  writeFileSync(
    `site/${game}.html`,
    filled(`${game}.html`, {
      header: familyHeader({
        id,
        links: [
          { href: "index.html", say: "pageBack" },
          { href: "docs/index.html", say: "pageDocs" },
          { href: "api.html", say: "pageApi" },
        ],
      }),
      footer: familyFooter({ id }),
      unreviewed: familyUnreviewed({ id }),
      script: panelScripts,
      panel,
      "frame-header": pageHeaderHtml(headerOf(names[game].en, names[game].ja)),
      "frame-credits": credits(),
    }),
  );
}

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Kazu · build a number-puzzle embed",
    description: "Choose a seeded or daily number puzzle, preview it and copy the embed code.",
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
  script: scripts,
  "frame-header": pageHeaderHtml({
    en: {
      name: "Kazu 数",
      what: "Embed builder",
      description: "Choose a number puzzle, preview it and copy the embed code.",
    },
    ja: {
      name: "数 Kazu",
      what: "埋め込みコードの作成",
      description: "数字のパズルを選んで、表示を確認し、埋め込みコードをコピーできます。",
    },
  }),
  "frame-credits": credits(),
};
writeFileSync("site/builder.html", filled("builder.html", builderParts));
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace(
    "<!--frame:credits-->",
    pageCreditsHtml(
      { en: ["A number puzzle from the Kazu package (MIT)."], ja: ["Kazu パッケージ（MIT）の数字パズルです。"] },
      { href: "https://johnmorrisdotca.github.io/kazu/", embed: true },
    ),
  ),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  allowOverwrite: true,
  external: ["./dist/*"],
});
