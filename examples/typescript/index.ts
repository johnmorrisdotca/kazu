import { checkKazu, generateKazu, type KazuPuzzle } from "@johnmorrisdotca/kazu";

const puzzle: KazuPuzzle = generateKazu("number-place", 9, "medium", 2026);
console.log(puzzle.givens.length, puzzle.solution.length);
console.log(checkKazu("number-place", 9, puzzle.givens, puzzle.solution).ok);

// @ts-expect-error a seed is a number, not a word
const wrong: number = puzzle.givens;
console.log(typeof wrong);
