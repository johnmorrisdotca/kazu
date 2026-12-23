import "@johnmorrisdotca/kazu/element/define";

const board = document.createElement("kazu-board");
for (const [name, value] of Object.entries({
  kind: "number-place",
  grid: "9",
  level: "medium",
  seed: "2026",
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.querySelector("#kazu")!.append(board);
