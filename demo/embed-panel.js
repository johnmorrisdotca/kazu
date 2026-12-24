// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the puzzle the page is showing and its code.
// Each page says what it is showing in <html data-chosen>; the panel starts from that and follows it.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import { findKazuPuzzles } from "./dist/index.js";
import { mountPuzzle } from "./play.js";
import { BOARDS, boardAttributes, embedAddress, fitted, puzzleOf, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a puzzle, then take the code for your page.",
    grid: "Grid",
    level: "Level",
    seed: "Seed",
    levels: { easy: "Easy", medium: "Medium", hard: "Hard", "extra-hard": "Extra hard" },
    oneLevel: "One level",
    boards: "Number grids",
    players: "More puzzles",
    credit: "Kazu is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "パズルを選ぶと、ページ用のコードをコピーできます。",
    grid: "盤の大きさ",
    level: "むずかしさ",
    seed: "シード",
    levels: { easy: "やさしい", medium: "ふつう", hard: "むずかしい", "extra-hard": "とてもむずかしい" },
    oneLevel: "1段階のみ",
    boards: "数字の盤",
    players: "ほかのパズル",
    credit: "Kazu は MIT ライセンスのオープンソースです。",
  },
};

const panel = document.getElementById("embed-panel");
const seed = document.getElementById("embed-seed");
const grids = document.getElementById("embed-grid");
const levels = document.getElementById("embed-level");
const header = document.querySelector("kazoku-page-header");
const names = Object.fromEntries(findKazuPuzzles("").map((puzzle) => [puzzle.id, puzzle]));
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
let choices = { ...USUAL };
let shown = null;

const now = () => fitted({ ...choices, size: panel.size ?? USUAL.size, lang: lang() });

/** One row of the panel's own choices: a button for each, the chosen one pressed. */
function row(box, values, chosen, label, choose) {
  box.replaceChildren(
    ...values.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = String(value);
      button.textContent = label(value);
      button.setAttribute("aria-pressed", String(value === chosen));
      button.addEventListener("click", () => choose(value));
      return button;
    }),
  );
}

/** Draw into the box when it first comes into view: a puzzle costs time to make, and the panel is far down the page. */
function whenSeen(box, draw) {
  const watch = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watch.disconnect();
    // The panel measured an empty box: it measures again once the puzzle is in it.
    void Promise.resolve(draw()).then(() => requestAnimationFrame(() => panel.update()));
  });
  watch.observe(box);
  return box;
}

/** The picture the code makes: the board itself, or the puzzle's own player once its two modules have arrived. */
function preview() {
  const at = now();
  const box = document.createElement("div");
  // As tall as the picture is likely to be, so that drawing it moves little on the page. From the top, so that what
  // is taller than that runs downwards, where the panel measures it.
  box.style.cssText = `width: ${at.size}px; min-height: ${at.size}px; align-self: start`;
  return whenSeen(box, () => {
    if (!BOARDS[at.puzzle]) return mountPuzzle(box, at);
    const board = document.createElement("kazu-board");
    for (const [name, value] of Object.entries(boardAttributes(at)))
      if (name !== "width") board.setAttribute(name, value);
    box.append(board);
  });
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  const puzzle = puzzleOf(at.puzzle);
  document.getElementById("embed-title").textContent = words.title;
  document.getElementById("embed-text").textContent = words.text;
  for (const name of ["grid", "level", "seed"])
    document.getElementById(`embed-${name}-label`).textContent = words[name];
  row(
    grids,
    puzzle.grids,
    at.grid,
    (grid) => String(grid).replace(/^(\d+)(x(\d+))?$/, (_all, width, _x, height) => `${width}×${height ?? width}`),
    (grid) => {
      choices.grid = grid;
      refresh();
    },
  );
  if (puzzle.levels.length > 0)
    row(
      levels,
      puzzle.levels,
      at.level,
      (level) => words.levels[level],
      (level) => {
        choices.level = level;
        refresh();
      },
    );
  else {
    row(
      levels,
      [""],
      "",
      () => words.oneLevel,
      () => undefined,
    );
    levels.firstElementChild.disabled = true;
  }
  panel.setAttribute("lang", at.lang);
  panel.items = Object.keys(names).map((id) => ({
    id,
    label: names[id][at.lang],
    group: BOARDS[id] ? words.boards : words.players,
    words: `${names[id].en} ${names[id].ja}`,
  }));
  panel.value = at.puzzle;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** What the page is showing, read again when it says something new. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === shown) return;
  shown = said;
  const page = JSON.parse(said);
  choices = fitted({ ...USUAL, ...page });
  seed.value = String(choices.seed);
  // The page that holds many puzzles names the chosen one in its header line.
  if (document.getElementById("kinds") && header) {
    const { en, ja } = names[choices.puzzle];
    header.texts = {
      en: { name: "Kazu 数", what: en, description: header.getAttribute("description") },
      ja: { name: "数 Kazu", what: ja, description: header.getAttribute("description-ja") },
    };
  }
  refresh();
}

seed.addEventListener("input", () => {
  const value = seed.valueAsNumber;
  if (!Number.isInteger(value) || value < 1 || value > 2147483647) return;
  choices.seed = value;
  refresh();
});
panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "pick") choices.puzzle = detail.value;
  if (detail.reason === "pick" || detail.reason === "size") refresh();
});
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
