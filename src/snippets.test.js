// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BOARDS, PLAYERS, snippet, USUAL } from "../demo/snippets.js";
import * as generators from "./index.ts";
import { findKazuPuzzles, KAZU_SPECS } from "./index.ts";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

const made = Object.fromEntries(Object.entries(generators));

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/puzzle.tsx"],
      ["vue", "vue/Puzzle.vue"],
      ["svelte", "svelte/Puzzle.svelte"],
      ["angular", "angular/puzzle.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const chosen = { ...USUAL, puzzle: "towers", grid: 6, level: "hard", seed: 7, size: 320 };
    const code = snippet("html", chosen);
    for (const attribute of ['kind="towers"', 'grid="6"', 'level="hard"', 'seed="7"', 'width="320"'])
      expect(code).toContain(attribute);
    expect(snippet("iframe", chosen)).toContain(
      "embed/?kind=towers&amp;grid=6&amp;level=hard&amp;seed=7&amp;width=320",
    );
    const player = { ...USUAL, puzzle: "shikaku", grid: 10, level: "extra-hard" };
    expect(snippet("module", player)).toContain('generateShikaku(10, 10, "extra-hard", 2026)');
  });

  it("offers the sides and levels the package has", () => {
    for (const [kind, board] of Object.entries(BOARDS)) expect(board.grids).toEqual(KAZU_SPECS[kind].sizes);
    const ids = findKazuPuzzles("").map(({ id }) => id);
    expect([...Object.keys(BOARDS), ...Object.keys(PLAYERS)].sort()).toEqual(ids.sort());
  });

  it("writes arguments the generator of each puzzle takes", () => {
    for (const [puzzle, { name, call, usual, levels }] of Object.entries(PLAYERS))
      for (const level of levels.length > 0 ? ["medium"] : [undefined]) {
        const generate = made[`generate${name}`];
        const given = call({ grid: usual, level, seed: USUAL.seed }).map((value) =>
          typeof value === "string" ? value.replaceAll('"', "") : value,
        );
        expect(generate(...given), puzzle).toBeTruthy();
      }
  }, 120_000);
});
