// @vitest-environment happy-dom

import { afterEach, describe, expect, it, vi } from "vitest";
import { defineBoard, type KazuBoard } from "./element.ts";
import { type KazuEventDetail, mountKazu } from "./play-entry.ts";

const puzzle = { kind: "number-place", size: 4, givens: "14..2..1412.3..4", solution: "1432234141233214" } as const;

afterEach(() => {
  document.body.replaceChildren();
  document.documentElement.lang = "en";
});

describe("a Kazu board embedded by a host page", () => {
  it("restores a saved run and notes, emits its check and hint, and restarts from the printed grid", async () => {
    defineBoard("saved-kazu-board");
    const board = document.createElement("saved-kazu-board") as KazuBoard;
    const onChange = vi.fn<(detail: KazuEventDetail) => void>();
    const onCheck = vi.fn<(detail: KazuEventDetail) => void>();
    const onHint = vi.fn<(detail: KazuEventDetail) => void>();
    board.options = { onChange, onCheck, onHint };
    board.grid = 4;
    board.givens = puzzle.givens;
    board.solution = puzzle.solution;
    board.run = "..1.............";
    board.notes = "030001";
    board.elapsed = 65_000;
    board.hints = "show";
    board.setAttribute("check", "show");
    document.body.append(board);

    const { mount } = board;
    expect(board.detail).toMatchObject({ run: board.run, notes: board.notes, elapsedMs: 65_000, solved: false });
    expect(board.querySelector(".kzp-clock")?.textContent).toBe("1:05");
    board.check();
    expect(onCheck).toHaveBeenCalledWith(expect.objectContaining({ checks: 1, run: board.run }));
    expect(board.querySelectorAll(".kz-wrong")).toHaveLength(1);

    board.hint();
    expect(onHint).toHaveBeenCalledWith(expect.objectContaining({ hints: 1, helped: true, run: board.run }));
    expect(board.querySelectorAll(".kz-hint")).toHaveLength(1);

    board.lang = "ja";
    board.clock = false;
    await Promise.resolve();
    expect(board.mount).toBe(mount);
    expect(board.querySelector('[data-action="hint"]')?.textContent).toBe("ヒント");
    expect(board.querySelector<HTMLElement>(".kzp-clock")?.hidden).toBe(true);
    board.restart();
    expect(onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ run: ".".repeat(16), notes: "", elapsedMs: 0, hints: 0, checks: 0 }),
    );
    expect(board.game?.givens).toBe(puzzle.givens);
  });

  it("repeats a UTC daily puzzle, reports invalid inputs and recovers on a valid configuration", async () => {
    defineBoard("daily-kazu-board");
    const board = document.createElement("daily-kazu-board") as KazuBoard;
    const load = vi.fn();
    const error = vi.fn();
    board.addEventListener("kazu-load", load);
    board.addEventListener("kazu-error", error);
    board.daily = "2026-10-09";
    board.grid = 4;
    document.body.append(board);

    const dailyGivens = board.game?.givens;
    const dailySeed = board.detail?.seed;
    expect(load.mock.lastCall?.[0].detail).toEqual({
      kind: "number-place",
      grid: 4,
      day: "2026-10-09",
      seed: dailySeed,
    });
    board.daily = "2026-02-30";
    await Promise.resolve();
    expect(error.mock.lastCall?.[0].detail.message).toMatch(/real UTC date/);
    expect(board.mount).toBeNull();
    expect(board.querySelector('[role="status"]')).not.toBeNull();

    board.daily = "2026-10-09";
    await Promise.resolve();
    expect(board.game?.givens).toBe(dailyGivens);
    expect(board.detail?.seed).toBe(dailySeed);

    board.grid = 8;
    await Promise.resolve();
    expect(error.mock.lastCall?.[0].detail.message).toMatch(/grid size/);
    board.grid = 4;
    board.givens = "invalid";
    await Promise.resolve();
    expect(error.mock.lastCall?.[0].detail.message).toMatch(/valid givens/);

    board.daily = null;
    board.givens = null;
    board.seed = 42;
    await Promise.resolve();
    expect(board.hasAttribute("data-day")).toBe(false);
    expect(board.detail?.seed).toBe(42);
    board.remove();
    expect(board.mount).toBeNull();
    expect(board.children).toHaveLength(0);
  });

  it("applies a responsive width, theme and spoken label without resetting the puzzle", async () => {
    defineBoard("presented-kazu-board");
    const host = document.createElement("div");
    document.body.append(host);
    const shadow = host.attachShadow({ mode: "open" });
    const board = document.createElement("presented-kazu-board") as KazuBoard;
    board.style.width = "72%";
    board.setAttribute("aria-label", "Article puzzle");
    board.size = 4;
    board.seed = 42;
    shadow.append(board);
    const { mount } = board;

    board.width = 2800;
    board.theme = "dark";
    board.label = "Daily puzzle";
    await Promise.resolve();
    expect(board.style.width).toBe("2000px");
    expect(board.style.maxWidth).toBe("100%");
    expect(board.style.colorScheme).toBe("dark");
    expect(board.getAttribute("role")).toBe("group");
    expect(board.getAttribute("aria-label")).toBe("Daily puzzle");
    expect(shadow.querySelectorAll("style[data-kazu-embed-style]")).toHaveLength(1);

    board.width = null;
    board.theme = "auto";
    board.label = null;
    await Promise.resolve();
    expect(board.style.width).toBe("72%");
    expect(board.style.colorScheme).toBe("light dark");
    expect(board.hasAttribute("role")).toBe(false);
    expect(board.getAttribute("aria-label")).toBe("Article puzzle");
    expect(board.mount).toBe(mount);
  });
});

describe("the package's mounted player", () => {
  it("handles keyboard input, undo, and a saved run through the mounted handle", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const game = mountKazu(host, puzzle)!;
    try {
      const box = host.querySelector<HTMLElement>(".kzp-box")!;
      box.focus();
      box.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
      box.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
      box.dispatchEvent(new KeyboardEvent("keydown", { key: "#", code: "Digit3", shiftKey: true }));
      expect(game.game().notes[2]).toBe(1 << 3);
      box.dispatchEvent(new KeyboardEvent("keydown", { key: "3" }));
      expect(game.game().entries[2]).toBe(3);
      expect(game.game().notes[2]).toBe(0);
      box.dispatchEvent(new KeyboardEvent("keydown", { key: "z", ctrlKey: true }));
      expect(game.game().entries[2]).toBe(0);
      expect(game.game().notes[2]).toBe(1 << 3);

      expect(game.load({ ...puzzle, givens: "invalid" })).toBe(false);
      expect(game.game().notes[2]).toBe(1 << 3);
      expect(game.load({ ...puzzle, run: "..3.............", elapsed: 3_661_000 })).toBe(true);
      expect(game.detail()).toMatchObject({ run: "..3.............", notes: "", elapsedMs: 3_661_000 });
      expect(host.querySelector(".kzp-clock")?.textContent).toBe("1:01:01");
    } finally {
      game.destroy();
    }
    expect(host.children).toHaveLength(0);
  });
});
