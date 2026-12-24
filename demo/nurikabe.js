import { encodeNurikabe, generateNurikabe } from "./dist/nurikabe-entry.js";
import { mountNurikabe } from "./dist/nurikabe-play-entry.js";

let player;
const page = familyLanguage({
  id: "kazu",
  words: {
    en: {
      pitch: "Sudoku and grid number puzzles, each with exactly one answer.",
      name: "Kazu (数) is Japanese for number.",
      nameLink: "About the name",
      pageBack: "Number puzzles",
      pageDocs: "Docs",
      pageApi: "API",
      foot: "Nurikabe: islands and a connected sea.",
    },
    ja: {
      pitch: "ナンプレなどの数字パズル。どの問題も答えは一つだけです。",
      name: "Kazu（数）は数字を表す言葉です。",
      nameLink: "名前について",
      pageBack: "数字のパズル",
      pageDocs: "ドキュメント",
      pageApi: "APIリファレンス",
      foot: "ぬりかべ。島とつながる海のパズルです。",
    },
  },
  onChange: (next) => {
    translate(next);
    player?.set({ language: next });
  },
});
const WORDS = {
  en: {
    rules:
      "Shade the sea around the numbered cells, which stay white. Each white island holds exactly one number and has that many cells; the sea connects up, down and across and never forms a 2×2 square.",
    seed: "Seed",
    new: "New puzzle",
  },
  ja: {
    rules:
      "数字のあるマスは白いまま残し、ほかのマスを黒く塗って「海」を作ります。残った白マスのかたまりが「島」です。どの島にも数字が1つだけ入り、島のマス数はその数字と同じです。海はたてよこにひとつながりにし、2×2の黒い四角を作ってはいけません。",
    seed: "シード",
    new: "新しい問題",
  },
};
function translate(language) {
  const words = WORDS[language === "ja" ? "ja" : "en"];
  document.querySelector("#rules").textContent = words.rules;
  document.querySelector("#seed-label").textContent = words.seed;
  document.querySelector("#new").textContent = words.new;
  const notice = document.querySelector("#notice");
  notice.textContent = notice.textContent.replace(/^(Seed|シード)/, words.seed);
}
const mount = () => {
  try {
    const seed = Number(document.querySelector("#seed").value);
    const key = "kazu-nurikabe-progress";
    const puzzle = generateNurikabe(seed);
    player?.destroy();
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    player = mountNurikabe(document.querySelector("#board"), {
      board: puzzle,
      progress: saved?.seed === seed ? saved.progress : undefined,
      language: document.documentElement.lang === "ja" ? "ja" : "en",
      material: "ivory",
      pieces: "tiles",
      onChange: (game) => localStorage.setItem(key, JSON.stringify({ seed, progress: encodeNurikabe(game) })),
    });
    document.documentElement.dataset.chosen = JSON.stringify({ puzzle: "nurikabe", grid: 5, seed });
    document.querySelector("#notice").textContent =
      `${WORDS[document.documentElement.lang === "ja" ? "ja" : "en"].seed} ${seed}`;
  } catch (error) {
    document.querySelector("#notice").textContent = error.message;
  }
};
translate(page.lang);
document.querySelector("#new").onclick = mount;
mount();

import { attachDocsLink } from "./docs-link.js";

attachDocsLink();
