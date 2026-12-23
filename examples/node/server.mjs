// A server keeps a puzzle as its seed, makes it again, and checks an answer. No DOM, no browser globals.
import { checkKazu, generateKazu } from "@johnmorrisdotca/kazu";

const puzzle = generateKazu("number-place", 9, "medium", 2026);
const wrong = puzzle.solution.replace(/^./, (first) => (first === "1" ? "2" : "1"));
const check = (answer) => checkKazu("number-place", 9, puzzle.givens, answer).ok;
console.log(check(puzzle.solution), check(wrong));
