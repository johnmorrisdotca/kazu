import { describe, expect, it } from "vitest";

import { findKazuPuzzles, KAZU_PUZZLE_KINDS, type KazuTag, kazuPuzzleFacets, TAGS } from "./index.ts";

const ids = (matches: ReturnType<typeof findKazuPuzzles>) => matches.map(({ id }) => id);

describe("puzzle mechanics", () => {
  it("gives each tag a unique ID, translated names, a reading and search terms", () => {
    const byId = new Map<string, KazuTag>(TAGS.map((tag) => [tag.id, tag]));
    expect(byId.size).toBe(TAGS.length);
    for (const tag of byId.values()) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^\p{Script=Hiragana}+$/u);
      for (const locale of ["en", "ja", "fr"] as const) {
        expect(tag[locale]).toMatch(/\S/);
        expect(tag.search[locale].length).toBeGreaterThan(0);
        for (const word of tag.search[locale]) expect(word).toMatch(/\S/);
      }
      const seen = new Set([tag.id]);
      let parent = tag.parent;
      while (parent) {
        expect(byId.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
        parent = byId.get(parent)?.parent;
      }
    }
  });

  it("covers every kind with sorted, unique tags and includes every parent", () => {
    expect(ids(findKazuPuzzles())).toEqual([
      "number-place",
      "jigsaw",
      "diagonal",
      "sum-cages",
      "more-or-less",
      "towers",
      "shikaku",
      "hitori",
      "nurikabe",
      "akari",
      "juosan",
      "loop",
      "masyu",
      "yajilin",
      "ripple",
      "cross-sums",
      "regions",
      "heyawake",
    ]);
    const byId = new Map<string, KazuTag>(TAGS.map((tag) => [tag.id, tag]));
    const used = new Set<string>();
    for (const puzzle of KAZU_PUZZLE_KINDS) {
      expect(puzzle.tags.length).toBeGreaterThan(0);
      expect(puzzle.tags).toEqual([...new Set(puzzle.tags)].sort());
      for (const id of puzzle.tags) {
        used.add(id);
        const tag = byId.get(id);
        expect(tag).toBeDefined();
        if (tag?.parent) expect(puzzle.tags).toContain(tag.parent);
      }
    }
    expect([...used].sort()).toEqual([...byId.keys()].sort());
  });

  it("indexes the ID, names, reading and every search term of each mechanic", () => {
    for (const { id, en, ja, fr, reading, search } of TAGS) {
      const expected = ids(findKazuPuzzles({ tag: id }));
      expect(expected.length).toBeGreaterThan(0);
      for (const term of [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr]) {
        expect(ids(findKazuPuzzles(term)), term).toEqual(expect.arrayContaining(expected));
      }
    }
  });
});

describe("finding puzzle kinds", () => {
  it("finds the intended sets by mechanic", () => {
    expect(ids(findKazuPuzzles("Latin square"))).toEqual([
      "number-place",
      "jigsaw",
      "diagonal",
      "sum-cages",
      "more-or-less",
      "towers",
    ]);
    expect(ids(findKazuPuzzles("single loop"))).toEqual(["loop", "masyu", "yajilin"]);
    expect(ids(findKazuPuzzles("領域分割"))).toEqual(["shikaku", "nurikabe", "regions"]);
    expect(ids(findKazuPuzzles("りょういきぶんかつ"))).toEqual(["shikaku", "nurikabe", "regions"]);
    expect(ids(findKazuPuzzles("CARRE LATIN"))).toEqual(ids(findKazuPuzzles("Latin square")));
  });

  it("puts exact names and aliases first and matches across names and mechanics", () => {
    expect(ids(findKazuPuzzles("Loop"))).toEqual(["loop", "masyu", "yajilin"]);
    expect(ids(findKazuPuzzles("Sudoku"))[0]).toBe("number-place");
    expect(ids(findKazuPuzzles("Slitherlink"))).toEqual(["loop"]);
    expect(ids(findKazuPuzzles("sudoku sum-cages"))).toEqual(["sum-cages"]);
    expect(ids(findKazuPuzzles("ヤジリン single loop"))).toEqual(["yajilin"]);
    expect(ids(findKazuPuzzles("やじりん"))).toEqual(["yajilin"]);
    expect(ids(findKazuPuzzles("縦横さん"))).toEqual(["juosan"]);
    expect(ids(findKazuPuzzles("フィルオミノ"))).toEqual(["regions"]);
  });

  it("combines a text query with any of the requested tags", () => {
    expect(ids(findKazuPuzzles({ text: "loop", tag: ["shading", "rectangles"] }))).toEqual(["yajilin"]);
    expect(ids(findKazuPuzzles({ tag: ["loop", "rectangles"] }))).toEqual(["shikaku", "loop", "masyu", "yajilin"]);
    expect(findKazuPuzzles({ tag: [] })).toEqual([]);
  });

  it("counts matching kinds under all of their tags, including parents", () => {
    expect(kazuPuzzleFacets().tags).toMatchObject({ "number-placement": 9, "latin-square": 6, loop: 3 });
    expect(kazuPuzzleFacets({ text: "single loop", tag: "shading" }).tags).toEqual({
      adjacency: 1,
      loop: 1,
      path: 1,
      shading: 1,
    });
    expect(kazuPuzzleFacets({ tag: "rectangles" }).tags).toEqual({ rectangles: 1, "region-partition": 1 });
  });

  it("browses on blank input and returns no matches for unknown words", () => {
    expect(findKazuPuzzles(" \t")).toEqual(KAZU_PUZZLE_KINDS);
    expect(findKazuPuzzles("snorfleplonk")).toEqual([]);
    expect(findKazuPuzzles("loop snorfleplonk")).toEqual([]);
    expect(kazuPuzzleFacets("???")).toEqual({ tags: {} });
  });
});
