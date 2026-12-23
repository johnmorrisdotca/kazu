import { encodeNurikabe, generateNurikabe } from "./dist/nurikabe-entry.js";
import { mountNurikabe } from "./dist/nurikabe-play-entry.js";

let player;
familyLanguage({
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
  onChange: (language) => {
    document.querySelector("#rules").textContent = {
      en: "Shade the sea around numbered islands. Each island has the numbered area; sea cells connect and never form a 2×2 square.",
      ja: "数字のマスがある島を残して、ほかのマスを海として塗ります。島のマス数は、その数字と同じです。海はひとつながりにし、2×2のかたまりは作れません。",
    }[language === "ja" ? "ja" : "en"];
    player?.set({ language });
  },
});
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
    document.querySelector("#notice").textContent = `Seed ${seed}`;
  } catch (error) {
    document.querySelector("#notice").textContent = error.message;
  }
};
document.querySelector("#new").onclick = mount;
mount();

import { attachDocsLink } from "./docs-link.js";

attachDocsLink();
