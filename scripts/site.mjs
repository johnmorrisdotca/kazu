// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Kazu's own, the page's script and the
// compiled library beside it.
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { API_CSS, apiPage } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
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

const row = (testid, label, help) =>
  `<div class="setup fam-row" data-help-en="${escapeHtml(help[0])}" data-help-ja="${escapeHtml(help[1])}"><span class="fam-label" data-say="${label}"></span><div class="fam-seg" role="group" data-say-label="${label}" id="${testid}" data-testid="${testid}"></div></div>`;

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Kazu: a Sudoku, a Killer Sudoku, a Futoshiki and a Skyscrapers puzzle, each part filled in.";

const page = `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({
      id,
      title: "Kazu 数 — Sudoku and grid number puzzles",
      description:
        "Play six number puzzles in your browser: Sudoku (4×4 to a 25×25 Colossus), Jigsaw, Diagonal and Killer Sudoku, Futoshiki and Skyscrapers. Pencil marks, hints that say why, undo and a clock. Free and open source, in English and Japanese.",
      ogTitle: "Kazu 数 — Sudoku and grid number puzzles",
      ogDescription: "Sudoku, Killer Sudoku, Futoshiki, Skyscrapers and more. Every puzzle has exactly one answer.",
    })}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${ICON}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="kazu.css" />
  </head>
  <body>
    <main>
      ${familyHeader({
        id,
        links: [
          { href: "docs/index.html", say: "pageDocs" },
          { href: "api.html", say: "pageApi" },
        ],
      })}
      <nav aria-label="More grid puzzles"><a href="shikaku.html">Shikaku</a> · <a href="hitori.html">Hitori</a> · <a href="nurikabe.html">Nurikabe</a> · <a href="akari.html">Akari</a> · <a href="juosan.html">Juosan</a> · <a href="loop.html">Loop</a> · <a href="masyu.html">Masyu</a> · <a href="yajilin.html">Yajilin</a> · <a href="ripple.html">Ripple Effect</a> · <a href="cross-sums.html">Cross Sums</a> · <a href="regions.html">Regions</a> · <a href="heyawake.html">Heyawake</a></nav>
      ${row("kinds", "puzzle", ["Choose which of the six puzzles to play. Each one has its own rules, listed below the board.", "遊ぶパズルを、六つの中から選びます。ルールは盤の下に載っています。"])}
      ${row("sizes", "size", ["Choose the size of the grid. A bigger grid takes longer.", "盤の大きさを選びます。大きいほど時間がかかります。"])}
      ${row("levels", "level", ["Choose how hard the puzzle is. Easy can be solved by reasoning alone; hard may ask you to try something and see.", "問題のむずかしさを選びます。やさしい問題は推理だけで解け、むずかしい問題では試してみる場面があります。"])}
      <div class="setup fam-row" data-help-en="Start a different puzzle of this kind, size and level. The seed names it, so the same seed always makes the same puzzle." data-help-ja="同じ種類、大きさ、むずかしさの別の問題を始めます。シードが問題の名前で、同じシードからはいつも同じ問題ができます。">
        <button type="button" class="fam-button" id="new" data-testid="new" data-say="newPuzzle"></button>
        <button type="button" class="fam-button" id="restart" data-testid="restart" data-say="restart">Restart</button>
        <span class="fam-chip" id="seed" data-testid="seed"></span>
      </div>
      <div class="table fam-felt" id="board" data-testid="board"></div>
      <section class="settings" aria-labelledby="play-title">
        <h2 id="play-title" data-say="play"></h2>
        ${row("hints", "hints", ["What the Hint button does: fills the cell in, only points at it and says why, or is taken away. A solve that used a hint counts as helped.", "ヒントボタンの動きです。数字を入れる、指して理由を言うだけ、ボタンをなくす、から選びます。ヒントを使って解くと「助けあり」になります。"])}
        ${row("check", "check", ["What the Check button does: says how many cells are wrong, also marks them, or is taken away. It never says which unless you choose Marks them.", "確かめるボタンの動きです。まちがいの数を言う、印もつける、ボタンをなくす、から選びます。「印をつける」以外では、どこがまちがいかは言いません。"])}
        ${row("conflicts", "conflicts", ["Show in red any number that breaks a rule, as soon as you write it, without saying what the answer is.", "ルールに反する数字を、書いたらすぐ赤く表示します。答えは教えません。"])}
        ${row("peers", "peers", ["Colour the row, column and group of the cell you chose, and every cell holding the same number.", "選んだマスの行、列、グループと、同じ数字のマスに色をつけます。"])}
      </section>
      <section class="more rules" aria-labelledby="rules-title">
        <h2 id="rules-title"></h2>
        <p id="rules-tagline"></p>
        <ul id="rules-list"></ul>
        <p id="rules-origin"></p>
      </section>
      ${familyUnreviewed({ id })}
      <section class="more" aria-labelledby="more-title">
        <h2 id="more-title" data-say="moreTitle"></h2>
        <p data-say="moreText"></p>
        <ul class="uses">
          ${uses.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join("\n          ")}
        </ul>
      </section>
      <section class="more tag" aria-labelledby="tag-title">
        <h2 id="tag-title" data-say="tagTitle"></h2>
        <p data-say="tagText"></p>
        <kazu-board id="tag" data-testid="tag" kind="sum-cages" size="6" level="easy" seed="42" hints="show"></kazu-board>
      </section>
      <details class="more">
        <summary data-say="findPuzzles">Find puzzles</summary>
        <form id="puzzle-search" role="search">
          <label for="puzzle-query" data-say="puzzleQuery">Name or mechanic</label>
          <input class="fam-field" id="puzzle-query" type="search" />
          <button class="fam-button" type="submit" data-say="searchPuzzles">Search</button>
        </form>
        <p id="puzzle-match-count" role="status"></p>
        <ul id="puzzle-matches"></ul>
      </details>
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    <script type="module" src="dist/element-define.js"></script>
    <script type="module" src="demo.js"></script>
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
appendFileSync(
  "site/family.css",
  `
:root { --muted: #646860; }
:where(aside, .masyu-intro, .yajilin-intro) :is(button, input, select) { background-color: var(--surface); }
`,
);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Kazu", icon: ICON }));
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
  const gamePage = readFileSync(`demo/${game}.html`, "utf8")
    .replace(
      "<!--family-header-->",
      familyHeader({
        id,
        links: [
          { href: "index.html", say: "pageBack" },
          { href: "docs/index.html", say: "pageDocs" },
          { href: "api.html", say: "pageApi" },
        ],
      }),
    )
    .replace("<!--family-footer-->", familyFooter({ id }))
    .replace("<!--family-unreviewed-->", familyUnreviewed({ id }))
    .replace("<!--family-script-->", `<script>${FAMILY_SCRIPT}</script>`);
  writeFileSync(`site/${game}.html`, gamePage);
}

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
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
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8").replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
