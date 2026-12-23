import "@johnmorrisdotca/kazu/element/define";
import { createElement } from "react";

export function Puzzle() {
  return createElement("kazu-board", {
    kind: "number-place",
    grid: "9",
    level: "medium",
    seed: "2026",
    width: "480",
    lang: "en",
  });
}
