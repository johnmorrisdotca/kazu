// @vitest-environment happy-dom

import { afterEach, expect, it, vi } from "vitest";
import { mountAkari } from "./akari-play-entry.ts";
import { generateCrossSums } from "./cross-sums-entry.ts";
import { mountCrossSums } from "./cross-sums-play-entry.ts";
import { generateHeyawake } from "./heyawake-entry.ts";
import { mountHeyawake } from "./heyawake-play-entry.ts";
import { generateHitori } from "./hitori-entry.ts";
import { mountHitori } from "./hitori-play-entry.ts";
import { generateJuosan } from "./juosan-entry.ts";
import { mountJuosan } from "./juosan-play-entry.ts";
import { mountLoop } from "./loop-play-entry.ts";
import { generateMasyu } from "./masyu-entry.ts";
import { mountMasyu } from "./masyu-play-entry.ts";
import { generateNurikabe } from "./nurikabe-entry.ts";
import { mountNurikabe } from "./nurikabe-play-entry.ts";
import { mountRegions } from "./regions-play-entry.ts";
import { generateRipple } from "./ripple-entry.ts";
import { mountRipple } from "./ripple-play-entry.ts";
import { mountShikaku } from "./shikaku-play-entry.ts";
import { generateYajilin } from "./yajilin-entry.ts";
import { mountYajilin } from "./yajilin-play-entry.ts";

function makeHost(): HTMLElement {
  const host = document.createElement("div");
  document.body.append(host);
  return host;
}

function clickButton(host: HTMLElement, text: string): void {
  const button = [...host.querySelectorAll("button")].find((item) => item.textContent === text);
  expect(button, text).toBeDefined();
  button!.click();
}

function cellAt(host: HTMLElement, index: number): HTMLButtonElement {
  return host.querySelector<HTMLButtonElement>(`button[data-cell="${index}"]`)!;
}

afterEach(() => document.body.replaceChildren());

it("mounts Akari as a named grid, toggles a bulb by keyboard and resumes a saved board", () => {
  const host = makeHost();
  const board = { width: 3, height: 2, cells: [null, false, null, null, null, null] } as const;
  const change = vi.fn();
  host.addEventListener("akari-change", change);
  const game = mountAkari(host, { board });

  const grid = host.querySelector('[role="grid"][aria-label="Akari"]')!;
  expect(grid.querySelectorAll('[role="row"]')).toHaveLength(2);
  expect(grid.querySelectorAll('[role="row"] > [role="gridcell"] > button')).toHaveLength(6);
  expect(grid.querySelector<HTMLButtonElement>('button[data-cell="1"]')?.disabled).toBe(true);
  grid.querySelector('button[data-cell="0"]')!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
  expect(game.game().bulbs).toEqual([0]);
  expect(change.mock.lastCall?.[0].detail.bulbs).toEqual([0]);
  expect(host.querySelector('button[data-cell="0"]')?.getAttribute("aria-pressed")).toBe("true");

  const progress = game.progress();
  game.destroy();
  expect(host.children).toHaveLength(0);
  const restored = mountAkari(host, { board, progress, language: "ja" });
  expect(restored.game().bulbs).toEqual([0]);
  expect(host.querySelector('[role="grid"]')?.getAttribute("aria-label")).toBe("美術館");
  restored.restart();
  expect(restored.game().bulbs).toEqual([]);
});

it("emits a Loop finish once and preserves the drawn edges when a host remounts it", () => {
  const host = makeHost();
  const board = { width: 2, height: 2, clues: [null, null, null, null] } as const;
  const onFinish = vi.fn();
  const player = mountLoop(host, { board, onFinish });
  const edge = (id: number) => host.querySelector<HTMLButtonElement>(`button[data-edge="${id}"]`)!;

  edge(0).click();
  expect(edge(0).getAttribute("aria-pressed")).toBe("true");
  clickButton(host, "Undo");
  expect(player.game().edges).toEqual([]);
  for (const id of [0, 2, 6, 7]) edge(id).click();
  expect(onFinish).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ edges: [0, 2, 6, 7] }));
  edge(1).click();
  expect(onFinish).toHaveBeenCalledTimes(1);

  const progress = player.progress();
  player.destroy();
  const restored = mountLoop(host, { board, progress });
  expect(restored.game().edges).toEqual([0, 2, 6, 7]);
  restored.restart();
  expect(restored.game().edges).toEqual([]);
});

it("restores Regions entries for their own puzzle and ignores progress from a different clue grid", () => {
  const host = makeHost();
  const board = { width: 3, height: 3, givens: [2, 0, 0, 0, 0, 0, 0, 0, 0] } as const;
  const onChange = vi.fn();
  const player = mountRegions(host, { board, onChange });
  const digit = (cell: number, key: string) =>
    host.querySelector(`button[data-cell="${cell}"]`)!.dispatchEvent(new KeyboardEvent("keydown", { key }));

  digit(0, "5");
  expect(onChange).not.toHaveBeenCalled();
  digit(1, "2");
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ entries: [2, 2, 0, 0, 0, 0, 0, 0, 0] }));
  const saved = player.progress();
  clickButton(host, "Undo");
  expect(player.game().entries).toEqual(board.givens);
  player.destroy();

  const restored = mountRegions(host, { board, progress: saved });
  expect(restored.game().entries.slice(0, 2)).toEqual([2, 2]);
  restored.destroy();
  const other = mountRegions(host, { board: { ...board, givens: [3, ...board.givens.slice(1)] }, progress: saved });
  expect(other.game().entries.slice(0, 2)).toEqual([3, 0]);
});

it("keeps Cross Sums pencil marks separate from entries when a host saves and restores them", () => {
  const host = makeHost();
  const board = generateCrossSums(42, "easy", 6);
  const first = board.cells.findIndex((cell) => cell.kind === "white");
  const player = mountCrossSums(host, { board });
  const cells = () => host.querySelectorAll<HTMLButtonElement>(".kk-cell");

  expect(cells()[board.cells.findIndex((cell) => cell.kind === "black")]?.disabled).toBe(true);
  cells()[first]!.click();
  clickButton(host, "Pencil marks");
  clickButton(host, "3");
  expect(player.game().notes[first]).toEqual([3]);
  expect(player.game().values[first]).toBe(0);
  clickButton(host, "Pencil marks");
  clickButton(host, "4");
  expect(player.game().values[first]).toBe(4);
  clickButton(host, "Undo");
  expect(player.game().notes[first]).toEqual([3]);

  const progress = player.progress();
  expect(progress).not.toContain('"solution"');
  player.destroy();
  const restored = mountCrossSums(host, { board, progress });
  expect(restored.game().values[first]).toBe(0);
  expect(restored.game().notes[first]).toEqual([3]);
});

it("places Shikaku rectangles from two corners and clears them by keyboard", () => {
  const host = makeHost();
  const board = { width: 2, height: 2, clues: [2, 0, 2, 0] } as const;
  const player = mountShikaku(host, { board });
  const cell = (index: number) => host.querySelector<HTMLButtonElement>(`button[data-cell="${index}"]`)!;

  cell(0).click();
  expect(host.querySelector('[role="status"]')?.textContent).toBe("Choose the opposite corner.");
  cell(1).click();
  expect(player.game().rectangles).toEqual([{ x: 0, y: 0, width: 2, height: 1 }]);
  cell(1).dispatchEvent(new KeyboardEvent("keydown", { key: "Delete" }));
  expect(player.game().rectangles).toEqual([]);
  clickButton(host, "Undo");
  expect(player.game().rectangles).toHaveLength(1);
  player.restart();
  expect(player.game().rectangles).toEqual([]);
});

it("cycles Heyawake through three distinct marks and preserves an explicit white mark on restore", () => {
  const host = makeHost();
  const board = generateHeyawake(5, 4, "easy", 17);
  const initial = mountHeyawake(host, { board });

  for (const state of [true, false, null]) {
    cellAt(host, 0).click();
    expect(initial.game().entries[0]).toBe(state);
  }
  clickButton(host, "Undo");
  expect(initial.game().entries[0]).toBe(false);
  const progress = initial.progress();
  initial.destroy();

  const restored = mountHeyawake(host, { board, progress });
  expect(restored.game().entries[0]).toBe(false);
  expect(restored.game().entries[1]).toBeNull();
  restored.restart();
  expect(restored.game().entries.every((entry) => entry === null)).toBe(true);
  restored.destroy();
  const other = generateHeyawake(4, 4, "easy", 17);
  expect(mountHeyawake(host, { board: other, progress }).game().entries[0]).toBeNull();
});

it("finishes Hitori only after the solved shading is on the board and preserves the player's result", () => {
  const host = makeHost();
  const board = generateHitori(5, 7, "easy");
  const onFinish = vi.fn();
  const player = mountHitori(host, { board, onFinish });
  expect(onFinish).not.toHaveBeenCalled();

  board.solution.forEach((shaded, index) => {
    if (shaded) cellAt(host, index).click();
  });
  expect(onFinish).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ shaded: board.solution, helped: false }));
  const progress = player.progress();
  player.destroy();
  const restored = mountHitori(host, { board, progress });
  expect(restored.game().shaded).toEqual(board.solution);
});

it("enters and erases Juosan strokes from the keyboard and restores the erased mark on undo", () => {
  const host = makeHost();
  const board = generateJuosan(3, 2, "easy", 42);
  const player = mountJuosan(host, { board });
  const key = (value: string) => cellAt(host, 0).dispatchEvent(new KeyboardEvent("keydown", { key: value }));

  key("h");
  expect(player.game().marks[0]).toBe(1);
  key("v");
  expect(player.game().marks[0]).toBe(2);
  key("Delete");
  expect(player.game().marks[0]).toBe(0);
  clickButton(host, "Undo");
  expect(player.game().marks[0]).toBe(2);
  const progress = player.progress();
  player.destroy();
  expect(mountJuosan(host, { board, progress }).game().marks[0]).toBe(2);
});

it("draws a Masyu edge between neighbouring cells, retains the pearl labels and can undo the edge", () => {
  const host = makeHost();
  const board = generateMasyu(5, 7);
  const player = mountMasyu(host, { board });
  expect(host.querySelector("svg circle title")?.textContent).toMatch(/ pearl$/);

  cellAt(host, 0).click();
  cellAt(host, 2).click();
  expect(player.game().edges).toEqual([]);
  cellAt(host, 1).click();
  expect(player.game().edges).toHaveLength(1);
  expect(host.querySelectorAll("svg line")).toHaveLength(1);
  clickButton(host, "Undo");
  expect(player.game().edges).toEqual([]);
});

it("keeps Nurikabe clues above water while saving a mark on an unnumbered cell", () => {
  const host = makeHost();
  const board = generateNurikabe(42);
  const player = mountNurikabe(host, { board });
  const clue = board.clues.findIndex((value) => value > 0);
  const open = board.clues.indexOf(0);

  cellAt(host, clue).click();
  cellAt(host, open).click();
  expect(player.game().sea[clue]).toBe(false);
  expect(player.game().sea[open]).toBe(true);
  const progress = player.progress();
  player.destroy();
  const restored = mountNurikabe(host, { board, progress });
  expect(restored.game().sea[open]).toBe(true);
  restored.restart();
  expect(restored.game().sea[open]).toBe(false);
});

it("protects printed Ripple clues and restores notes in the accessible row and cell grid", () => {
  const host = makeHost();
  const board = generateRipple(9, 9, 42);
  const player = mountRipple(host, { board });
  const clue = board.clues.findIndex((value) => value !== null);
  const open = board.clues.indexOf(null);

  cellAt(host, clue).click();
  cellAt(host, clue).dispatchEvent(new KeyboardEvent("keydown", { key: "1" }));
  expect(player.game().values[clue]).toBe(board.clues[clue]);
  cellAt(host, open).click();
  cellAt(host, open).dispatchEvent(new KeyboardEvent("keydown", { key: "p" }));
  cellAt(host, open).dispatchEvent(new KeyboardEvent("keydown", { key: "2" }));
  expect(player.game().notes[open]).toEqual([2]);
  const progress = player.progress();
  player.destroy();
  const restored = mountRipple(host, { board, progress });
  expect(restored.game().notes[open]).toEqual([2]);
  expect(cellAt(host, open).closest('[role="row"]')?.children).toHaveLength(board.width);
});

it("switches Yajilin to shading with the space key and restores the mark without drawing an edge", () => {
  const host = makeHost();
  const board = generateYajilin(5, 17);
  const open = board.clues.indexOf(null);
  const player = mountYajilin(host, { board });

  cellAt(host, open).dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
  expect(player.game().shaded[open]).toBe(true);
  expect(player.game().edges).toEqual([]);
  expect(cellAt(host, open).getAttribute("aria-label")).toMatch(/shaded$/);
  const progress = player.progress();
  player.destroy();
  const restored = mountYajilin(host, { board, progress });
  expect(restored.game().shaded[open]).toBe(true);
  restored.restart();
  expect(restored.game().shaded[open]).toBe(false);
});
