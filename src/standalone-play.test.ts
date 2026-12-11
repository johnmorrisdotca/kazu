// @vitest-environment happy-dom

import { afterEach, expect, it, vi } from "vitest";
import { mountAkari } from "./akari-play-entry.ts";
import { generateCrossSums } from "./cross-sums-entry.ts";
import { mountCrossSums } from "./cross-sums-play-entry.ts";
import { mountLoop } from "./loop-play-entry.ts";
import { mountRegions } from "./regions-play-entry.ts";
import { mountShikaku } from "./shikaku-play-entry.ts";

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
