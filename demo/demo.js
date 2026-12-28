// The demo page's own script: a Kazu puzzle to play, any of the six, any size and level, played by the package's own
// `mountKazu` (the drawing, the number pad, pencil marks, Undo, Hint, Check, the clock), with every option the package has
// on a settings panel, kept on this device between visits, and spoken in the language the header's chooser picks.
// The page itself only chooses a puzzle and hands the settings on.

import { AKARI_STRINGS } from "./dist/akari-strings.js";
import { CROSS_SUMS_STRINGS } from "./dist/cross-sums-strings.js";
import { KAZU_NAMES, KAZU_SIZE_NAMES } from "./dist/draw-entry.js";
import { HITORI_STRINGS } from "./dist/hitori-strings.js";
import {
  findKazuPuzzles,
  freshKazuSeed,
  generateKazu,
  isKazuLevel,
  isKazuSeed,
  KAZU_KINDS,
  KAZU_LEVELS,
  KAZU_PUZZLE_KINDS,
  KAZU_SPECS,
} from "./dist/index.js";
import { JUOSAN_STRINGS } from "./dist/juosan-strings.js";
import { LOOP_STRINGS } from "./dist/loop-strings.js";
import { MASYU_STRINGS } from "./dist/masyu-strings.js";
import { NURIKABE_STRINGS } from "./dist/nurikabe-strings.js";
import { mountKazu } from "./dist/play-entry.js";
import { REGIONS_STRINGS } from "./dist/regions-strings.js";
import { RIPPLE_STRINGS } from "./dist/ripple-strings.js";
import { SHIKAKU_STRINGS } from "./dist/shikaku-strings.js";
import { KAZU_STRINGS } from "./dist/strings.js";
import { YAJILIN_STRINGS } from "./dist/yajilin-strings.js";
import { heyawakeWords } from "./heyawake-words.js";

const puzzles = Object.fromEntries(KAZU_PUZZLE_KINDS.map((puzzle) => [puzzle.id, puzzle]));
const players = {
  akari: AKARI_STRINGS,
  "cross-sums": CROSS_SUMS_STRINGS,
  hitori: HITORI_STRINGS,
  juosan: JUOSAN_STRINGS,
  loop: LOOP_STRINGS,
  masyu: MASYU_STRINGS,
  nurikabe: NURIKABE_STRINGS,
  regions: REGIONS_STRINGS,
  ripple: RIPPLE_STRINGS,
  shikaku: SHIKAKU_STRINGS,
  yajilin: YAJILIN_STRINGS,
};

// The page's own words, in the two languages it speaks. Set as text, never as HTML.
const WORDS = {
  en: {
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Sudoku and grid number puzzles, each with exactly one answer.",
    name: "Kazu (数) is Japanese for “number”, the everyday word, as in 数を数える, to count numbers.",
    nameLink: "About the name",
    gridPuzzles: "More grid puzzles",
    puzzle: "Puzzle",
    size: "Size",
    level: "Level",
    levels: { easy: "Easy", medium: "Medium", hard: "Hard" },
    newPuzzle: "New puzzle",
    restart: "Restart",
    seed: (seed) => `Seed ${seed}`,
    play: "While you play",
    hints: "Hint",
    hintsOptions: { place: "Fills it in", show: "Points only", off: "Off" },
    check: "Check",
    checkOptions: { count: "Counts", show: "Marks them", off: "Off" },
    conflicts: "Rule breaks",
    peers: "Highlight",
    on: "On",
    off: "Off",
    juosan: [
      "Put a horizontal or vertical mark in each cell.",
      "Each clue gives the difference between the two counts in its region.",
      "Never stack three horizontal marks in a column or put three vertical marks side by side in a row.",
    ],
    regions: "Choose a cell, select a number and press Enter.",
    line: "Tap two neighbouring cells to draw a line between them.",
    yajilin: "Use Shade to mark a cell and Line to join two neighbouring cells.",
    heyawake: "Tap a cell to cycle through black, white and blank.",
    rulesTitle: (name) => `How ${name} is played`,
    alsoKnown: (names) => (names.length === 0 ? "" : `Also known as ${names.join(", ")}.`),
    moreTitle: "Using it",
    moreText:
      "The package makes each puzzle, checks the rules, gives hints and draws the board. Each line below is all it takes.",
    tagTitle: "As a tag",
    tagText:
      "The same board in one element, with no framework: a Killer Sudoku made from a seed, asked to point at the hint instead of filling it in.",
    findPuzzles: "Find puzzles",
    puzzleQuery: "Name or mechanic",
    searchPuzzles: "Search",
    puzzleMatches: (count) => `${count} ${count === 1 ? "puzzle kind" : "puzzle kinds"}`,
    foot: "Every puzzle is made in your browser from a seed, and is proved to have exactly one answer. Nothing leaves this page.",
  },
  ja: {
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "ナンプレなどの数字パズル。どの問題も答えは一つだけです。",
    name: "「数」（かず）は、「数を数える」のように使う、ふだんのことばです。",
    nameLink: "名前について",
    gridPuzzles: "ほかのマス目のパズル",
    puzzle: "パズル",
    size: "大きさ",
    level: "むずかしさ",
    levels: { easy: "やさしい", medium: "ふつう", hard: "むずかしい" },
    newPuzzle: "新しい問題",
    restart: "やり直す",
    seed: (seed) => `シード ${seed}`,
    play: "遊ぶときの助け",
    hints: "ヒント",
    hintsOptions: { place: "入れる", show: "指すだけ", off: "なし" },
    check: "確かめる",
    checkOptions: { count: "数だけ", show: "印をつける", off: "なし" },
    conflicts: "ルール違反",
    peers: "ハイライト",
    on: "あり",
    off: "なし",
    juosan: [
      "各マスに横線か縦線を入れます。",
      "陣地の数字は、横線と縦線の本数の差です。",
      "横線を縦に、縦線を横に、3本以上続けて並べてはいけません。",
    ],
    crossSums: "矢印キーでマスを選び、数字キーか画面の数字を押して入力します。Pキーでメモのオンとオフを切り替えます。",
    regions: "マスを選び、数字を選んで「入力」を押します。",
    line: "隣り合うマスを順に押すと、その間に線が引けます。",
    yajilin: "「黒マス」でマスを黒くし、「線」で隣り合うマスをつなぎます。",
    heyawake: "マスを押すたびに、黒、白、空欄の順に切り替わります。",
    rulesTitle: (name) => `${name}の遊び方`,
    alsoKnown: (names) => (names.length === 0 ? "" : `別名：${names.join("、")}。`),
    moreTitle: "使い方",
    moreText:
      "このパッケージが問題を作り、ルールに合っているかを確かめ、ヒントを出して盤面を描きます。下の各行がそれぞれ必要なコードのすべてです。",
    tagTitle: "タグとして",
    tagText:
      "同じ盤面を、フレームワークなしの一つの要素で。シードから作ったサムナンプレで、ヒントは数字を入れず、指すだけにしています。",
    findPuzzles: "パズルを探す",
    puzzleQuery: "パズルの名前や遊び方",
    searchPuzzles: "検索",
    puzzleMatches: (count) => `${count}種類のパズル`,
    foot: "どの問題も、あなたのブラウザーでシードから作られ、答えがちょうど一つであることが確かめられています。このページの外には何も送られません。",
  },
};

const KEY = "kazu.page";
const params = new URLSearchParams(location.search);

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
};
const write = (value) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Not remembered on this device; the board still plays. */
  }
};
const pick = (asked, allowed, kept, fallback) =>
  allowed.includes(asked) ? asked : allowed.includes(kept) ? kept : fallback;

const kept = read();
let kind = pick(params.get("kind"), KAZU_KINDS, kept.kind, "number-place");
const sizes = { ...(kept.sizes ?? {}) };
const sizeOf = () =>
  KAZU_SPECS[kind].sizes.includes(Number(params.get("size")))
    ? Number(params.get("size"))
    : KAZU_SPECS[kind].sizes.includes(sizes[kind])
      ? sizes[kind]
      : KAZU_SPECS[kind].defaultSize;
let size = sizeOf();
let level = isKazuLevel(params.get("level")) ? params.get("level") : isKazuLevel(kept.level) ? kept.level : "medium";
let seed = isKazuSeed(Number(params.get("seed")))
  ? Number(params.get("seed"))
  : isKazuSeed(kept.seed) && kept.kind === kind && kept.size === size && kept.level === level
    ? kept.seed
    : freshKazuSeed();
const play = {
  hints: pick(params.get("hints"), ["place", "show", "off"], kept.play?.hints, "place"),
  check: pick(params.get("check"), ["count", "show", "off"], kept.play?.check, "count"),
  conflicts: params.has("conflicts") ? params.get("conflicts") !== "off" : kept.play?.conflicts !== false,
  peers: params.has("peers") ? params.get("peers") !== "off" : kept.play?.peers !== false,
};
// What was written on this very puzzle, kept so that leaving the page half way costs nothing.
let progress = kept.progress ?? null;
let mount = null;

const language = familyLanguage({ id: "kazu", words: WORDS, onChange: () => render() });
const say = (key, ...args) => {
  const word = WORDS[language.lang][key];
  return typeof word === "function" ? word(...args) : word;
};
const keep = () => write({ kind, sizes, level, seed, size, play, progress });
const puzzleKey = () => `${kind}/${size}/${level}/${seed}`;

const host = document.getElementById("board");
let ruleKind = kind;
const puzzleQuery = document.getElementById("puzzle-query");

function renderPuzzleMatches() {
  const matches = findKazuPuzzles(puzzleQuery.value);
  document.getElementById("puzzle-match-count").textContent = say("puzzleMatches", matches.length);
  document.getElementById("puzzle-matches").replaceChildren(
    ...matches.map(({ id, ...puzzle }) => {
      const link = document.createElement("a");
      link.className = "fam-chip";
      link.href = KAZU_KINDS.includes(id) ? `?kind=${id}` : `${id}.html`;
      link.textContent = puzzle[language.lang];
      const item = document.createElement("li");
      item.append(link);
      return item;
    }),
  );
}

function chip(button) {
  button.className = "fam-chip";
}

function seg(parent, items, chosen, choose, labelOf, extra) {
  parent.replaceChildren(
    ...items.map((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = String(item);
      button.setAttribute("aria-pressed", String(item === chosen));
      extra?.(button, item);
      button.append(...[].concat(labelOf(item)));
      button.addEventListener("click", () => choose(item));
      return button;
    }),
  );
}

function label(main, sub) {
  const nodes = [document.createTextNode(main)];
  if (sub !== undefined) {
    const small = document.createElement("span");
    small.className = "sub";
    small.textContent = sub;
    nodes.push(small);
  }
  return nodes;
}

function settings() {
  const lang = language.lang;
  document.getElementById("puzzle-title").textContent = KAZU_NAMES[kind][lang];
  seg(
    document.getElementById("kinds"),
    KAZU_KINDS,
    kind,
    (value) => choose({ kind: value }),
    (value) => label(KAZU_NAMES[value][lang]),
    chip,
  );
  seg(
    document.getElementById("sizes"),
    KAZU_SPECS[kind].sizes,
    size,
    (value) => choose({ size: value }),
    (value) => label(`${value}×${value}`, KAZU_SIZE_NAMES[kind][value]?.[lang]),
  );
  seg(
    document.getElementById("levels"),
    KAZU_LEVELS,
    level,
    (value) => choose({ level: value }),
    (value) => label(say("levels")[value]),
  );
  seg(
    document.getElementById("hints"),
    ["place", "show", "off"],
    play.hints,
    (value) => changePlay({ hints: value }),
    (value) => label(say("hintsOptions")[value]),
  );
  seg(
    document.getElementById("check"),
    ["count", "show", "off"],
    play.check,
    (value) => changePlay({ check: value }),
    (value) => label(say("checkOptions")[value]),
  );
  seg(
    document.getElementById("conflicts"),
    [true, false],
    play.conflicts,
    (value) => changePlay({ conflicts: value }),
    (value) => label(say(value ? "on" : "off")),
  );
  seg(
    document.getElementById("peers"),
    [true, false],
    play.peers,
    (value) => changePlay({ peers: value }),
    (value) => label(say(value ? "on" : "off")),
  );
  document.getElementById("seed").textContent = say("seed", seed);
}

function ruleLines(id, lang) {
  const tap = KAZU_STRINGS[lang].tap;
  if (KAZU_NAMES[id]) return [...KAZU_NAMES[id].rules[lang], tap];
  if (id === "heyawake") return [...heyawakeWords[lang].rules, say("heyawake")];

  const lines = players[id][lang].help.split(/(?<=\.) |(?<=。)/);
  if (id === "juosan") return [...say("juosan"), ...lines];
  if (id === "cross-sums" && lang === "ja") lines.splice(2, 1, ...say("crossSums").split(/(?<=。)/));
  if (id === "regions") lines.splice(3, 0, say("regions"));
  if (id === "masyu") lines.push(say("line"));
  if (id === "yajilin") lines.push(say("yajilin"));
  if (id === "ripple") lines.push(tap);
  return lines;
}

function rules() {
  const lang = language.lang;
  const info = KAZU_NAMES[ruleKind];
  const puzzle = puzzles[ruleKind];
  document.getElementById("rules-title").textContent = say("rulesTitle", puzzle[lang]);
  document.getElementById("rules-tagline").textContent = info?.tagline[lang] ?? "";
  document.getElementById("rules-list").replaceChildren(
    ...ruleLines(ruleKind, lang).map((line) => {
      const item = document.createElement("li");
      item.textContent = line;
      return item;
    }),
  );
  document.getElementById("rules-origin").textContent = info
    ? `${info.origin[lang]} ${say("alsoKnown", info.alsoKnownAs)}`.trim()
    : "";
}

function renderRulePicker() {
  const picker = document.getElementById("rule-kinds");
  picker.setAttribute("aria-label", say("puzzle"));
  seg(
    picker,
    Object.keys(puzzles),
    ruleKind,
    (id) => {
      ruleKind = id;
      for (const button of picker.children) {
        button.setAttribute("aria-pressed", String(button.dataset.value === ruleKind));
      }
      rules();
    },
    (id) => puzzles[id][language.lang],
    chip,
  );
  rules();
}

function renderGridPuzzles() {
  const links = document.getElementById("grid-puzzles");
  links.setAttribute("aria-label", say("gridPuzzles"));
  for (const { id, ...puzzle } of KAZU_PUZZLE_KINDS) {
    const link = links.querySelector(`a[href="${id}.html"]`);
    if (link) link.textContent = puzzle[language.lang];
  }
}

function render() {
  language.say();
  settings();
  renderGridPuzzles();
  renderRulePicker();
  renderPuzzleMatches();
}

function changePlay(next) {
  Object.assign(play, next);
  keep();
  mount?.set(play);
  settings();
}

/** Put the address, the device and the page in step with the puzzle being played. */
function remember() {
  const query = new URLSearchParams(location.search);
  for (const [name, value] of Object.entries({ kind, size, level, seed })) query.set(name, String(value));
  history.replaceState(history.state, "", `${location.pathname}?${query.toString()}${location.hash}`);
  document.documentElement.dataset.chosen = JSON.stringify({ puzzle: kind, grid: size, level, seed });
  keep();
}

function put() {
  const made = generateKazu(kind, size, level, seed);
  const same = progress !== null && progress.key === puzzleKey();
  const entry = {
    kind,
    size,
    givens: made.givens,
    solution: made.solution,
    level,
    seed,
    run: same ? progress.run : undefined,
    notes: same ? progress.notes : undefined,
    elapsed: same ? progress.elapsed : undefined,
  };
  if (mount === null) {
    mount = mountKazu(host, {
      ...entry,
      ...play,
      onChange: (detail) => {
        progress =
          detail.run.replace(/\./g, "") === "" && detail.notes === ""
            ? null
            : { key: puzzleKey(), run: detail.run, notes: detail.notes, elapsed: detail.elapsedMs };
        keep();
        host.dataset.filled = String(detail.progress.filled);
      },
      onSolve: () => {
        progress = null;
        keep();
      },
    });
  } else mount.load(entry);
  host.dataset.seed = String(seed);
  host.dataset.filled = String(mount.detail().progress.filled);
}

/** Choose another puzzle, size or level: a puzzle of the choice, from a new seed. */
function choose(next) {
  if (next.kind !== undefined) {
    sizes[kind] = size;
    kind = next.kind;
    ruleKind = kind;
    size = KAZU_SPECS[kind].sizes.includes(sizes[kind]) ? sizes[kind] : KAZU_SPECS[kind].defaultSize;
  }
  if (next.size !== undefined) {
    size = next.size;
    sizes[kind] = size;
  }
  if (next.level !== undefined) level = next.level;
  seed = freshKazuSeed();
  progress = null;
  params.delete("size");
  params.delete("kind");
  params.delete("level");
  params.delete("seed");
  remember();
  put();
  render();
}

document.getElementById("new").addEventListener("click", () => {
  seed = freshKazuSeed();
  progress = null;
  remember();
  put();
  render();
});
document.getElementById("restart").addEventListener("click", () => {
  mount?.restart();
  progress = null;
  keep();
});
document.getElementById("puzzle-search").addEventListener("submit", (event) => {
  event.preventDefault();
  renderPuzzleMatches();
});

remember();
put();
render();
host.dataset.ready = "true";

import { attachDocsLink } from "./docs-link.js";

attachDocsLink();
