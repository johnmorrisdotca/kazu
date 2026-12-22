/**
 * Kazu 数: the Numbers family of grid puzzles. Sudoku, Jigsaw Sudoku, Diagonal Sudoku, Killer Sudoku
 * (Sum Cages), Futoshiki (More or Less) and Skyscrapers (Towers): a seeded generator whose every puzzle
 * has exactly one answer, at three levels; a solver that counts answers; a check that reads a finished
 * grid in O(cells); a hint that says which cell to fill next and why; puzzles and runs as short codes;
 * and a game in play as pure functions. The drawing is `@johnmorrisdotca/kazu/draw`, playing in a page
 * is `@johnmorrisdotca/kazu/play`, and the tag is `@johnmorrisdotca/kazu/element/define`.
 */

export * from "./akari-entry.ts";
export * from "./catalogue.ts";
export * from "./cells.ts";
export * from "./check.ts";
export * from "./check-reasons.ts";
export { kazuClockText } from "./clock.ts";
export * from "./conflicts.ts";
export * from "./cross-sums-entry.ts";
export * from "./game.ts";
export * from "./generate.ts";
export * from "./givens.ts";
export * from "./heyawake-entry.ts";
export * from "./hint.ts";
export * from "./hitori-entry.ts";
export { decodeJigsaw, decodeRegions, encodeJigsaw, encodeRegions, generateJigsaw } from "./jigsaw.ts";
export * from "./juosan-entry.ts";
export * from "./kinds.ts";
export type { Boxes } from "./layout.ts";
export { boxedLayout, boxOf, KAZU_BOXES, neighbours, regionsAreSound } from "./layout.ts";
export * from "./loop-entry.ts";
export * from "./masyu-entry.ts";
export { generateMoreOrLess } from "./more-or-less.ts";
export type { Mark } from "./more-or-less-code.ts";
export { decodeMoreOrLess, encodeMoreOrLess, NO_MARK } from "./more-or-less-code.ts";
export { generateDiagonal, generateNumberPlace } from "./number-place.ts";
export * from "./nurikabe-entry.ts";
export * from "./progress.ts";
export type { Random } from "./random.ts";
export { freshKazuSeed, isKazuSeed, KAZU_SEED_MOST, seededRandom, shuffled } from "./random.ts";
export * from "./regions-entry.ts";
export * from "./ripple-entry.ts";
export * from "./shikaku-entry.ts";
export * from "./solve.ts";
export type { Cage, Segment } from "./sum-cages.ts";
export { CAGE_LETTERS, cageOutline, decodeKiller, encodeKiller, generateSumCages } from "./sum-cages.ts";
export { type KazuTag, TAGS } from "./tags.ts";
export { generateTowers } from "./towers.ts";
export type { TowerClues, TowerSide } from "./towers-code.ts";
export { cluesOf, decodeTowers, encodeTowers, lineFrom, noClues, TOWER_SIDES, towersSeen } from "./towers-code.ts";
export { VERSION } from "./version.ts";
export * from "./yajilin-entry.ts";
