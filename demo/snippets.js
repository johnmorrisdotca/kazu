// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel, the embed page and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/kazu/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kazu@2/dist/";
const PACKAGE = "@johnmorrisdotca/kazu";
const DEFINE = `${PACKAGE}/element/define`;
const ELEMENT_LEVELS = ["easy", "medium", "hard"];
const FOUR_LEVELS = [...ELEMENT_LEVELS, "extra-hard"];

/** The six grids `<kazu-board>` draws, with the sides each one takes. */
export const BOARDS = {
  "number-place": { grids: [4, 6, 9, 16, 25], usual: 9, levels: ELEMENT_LEVELS },
  jigsaw: { grids: [5, 6, 7, 9], usual: 7, levels: ELEMENT_LEVELS },
  diagonal: { grids: [6, 9], usual: 9, levels: ELEMENT_LEVELS },
  "sum-cages": { grids: [6, 9], usual: 9, levels: ELEMENT_LEVELS },
  "more-or-less": { grids: [4, 5, 6, 7], usual: 5, levels: ELEMENT_LEVELS },
  towers: { grids: [4, 5, 6, 7], usual: 5, levels: ELEMENT_LEVELS },
};

const square = (grid) => [grid, grid];
const sides = (grid) => String(grid).split("x").map(Number);

/**
 * The twelve puzzles with a player of their own. `call` writes the arguments of the puzzle's generator in the order
 * that generator takes them, each as it stands in code.
 */
export const PLAYERS = {
  akari: {
    name: "Akari",
    grids: [5, 7, 10, 14],
    usual: 7,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [...square(grid), seed, `"${level}"`],
  },
  "cross-sums": {
    name: "CrossSums",
    grids: [6, 8, 10, 12],
    usual: 8,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [seed, `"${level}"`, grid],
  },
  heyawake: {
    name: "Heyawake",
    grids: [4, 5, 6],
    usual: 5,
    levels: ELEMENT_LEVELS,
    call: ({ grid, level, seed }) => [...square(grid), `"${level}"`, seed],
  },
  hitori: {
    name: "Hitori",
    grids: [5, 6, 7, 8],
    usual: 6,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [grid, seed, `"${level}"`],
  },
  juosan: {
    name: "Juosan",
    grids: ["3x2", "2x3"],
    usual: "3x2",
    levels: ELEMENT_LEVELS,
    call: ({ grid, level, seed }) => [...sides(grid), `"${level}"`, seed],
  },
  loop: {
    name: "Loop",
    grids: [5, 7, 10],
    usual: 7,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [...square(grid), seed, `"${level}"`],
  },
  masyu: { name: "Masyu", grids: [5], usual: 5, levels: [], call: ({ grid, seed }) => [grid, seed] },
  nurikabe: { name: "Nurikabe", grids: [5], usual: 5, levels: [], call: ({ seed }) => [seed] },
  regions: {
    name: "Regions",
    grids: [6, 8, 10],
    usual: 6,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [...square(grid), `"${level}"`, seed],
  },
  ripple: { name: "Ripple", grids: [9], usual: 9, levels: [], call: ({ grid, seed }) => [...square(grid), seed] },
  shikaku: {
    name: "Shikaku",
    grids: [5, 7, 10],
    usual: 7,
    levels: FOUR_LEVELS,
    call: ({ grid, level, seed }) => [...square(grid), `"${level}"`, seed],
  },
  yajilin: { name: "Yajilin", grids: [5], usual: 5, levels: [], call: ({ grid, seed }) => [grid, seed] },
};

export const USUAL = { puzzle: "number-place", grid: 9, level: "medium", seed: 2026, size: 480, lang: "en" };

export const puzzleOf = (id) => BOARDS[id] ?? PLAYERS[id];

/** The choices made to fit a puzzle: a side or a level it does not have becomes the one it starts with. */
export function fitted(choices) {
  const puzzle = puzzleOf(choices.puzzle) ?? BOARDS[USUAL.puzzle];
  const grid = puzzle.grids.find((one) => String(one) === String(choices.grid)) ?? puzzle.usual;
  const level = puzzle.levels.includes(choices.level) ? choices.level : "medium";
  return { ...choices, puzzle: puzzleOf(choices.puzzle) ? choices.puzzle : USUAL.puzzle, grid, level };
}

/** `<kazu-board>`'s attributes for these choices, in the order they are written. */
export const boardAttributes = ({ puzzle, grid, level, seed, size, lang }) => ({
  kind: puzzle,
  grid: String(grid),
  level,
  seed: String(seed),
  width: String(size),
  lang,
});

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  const made = fitted(choices);
  const query = BOARDS[made.puzzle]
    ? boardAttributes(made)
    : { kind: made.puzzle, grid: made.grid, level: made.level, seed: made.seed, width: made.size, lang: made.lang };
  if (PLAYERS[made.puzzle]?.levels.length === 0) delete query.level;
  return `${base}embed/?${new URLSearchParams(query)}`;
}

/** The frame the embed page needs for a puzzle of this width: the board, and the controls and words under it. */
export const frameHeight = ({ puzzle, size }) => (BOARDS[puzzle] ? size + 460 : Math.max(size + 360, 760));

const attributes = (choices) =>
  Object.entries(boardAttributes(choices))
    .map(([name, value]) => `  ${name}="${value}"`)
    .join("\n");
const object = (choices, pad) =>
  Object.entries(boardAttributes(choices))
    .map(([name, value]) => `${pad}${name}: "${value}",`)
    .join("\n");

const element = {
  html: (choices) => `<script type="module" src="${CDN}element-define.js"></script>
<kazu-board
${attributes(choices)}
></kazu-board>`,
  module: (choices) => `import "${DEFINE}";

const board = document.createElement("kazu-board");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  board.setAttribute(name, value);
document.querySelector("#kazu")!.append(board);`,
  react: (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Puzzle() {
  return createElement("kazu-board", {
${object(choices, "    ")}
  });
}`,
  vue: (choices) => `<script setup lang="ts">
import "${DEFINE}";

const board = {
${object(choices, "  ")}
};
</script>

<template>
  <kazu-board v-bind="board"></kazu-board>
</template>`,
  svelte: (choices) => `<script lang="ts">
  import "${DEFINE}";

  const board = {
${object(choices, "    ")}
  };
</script>

<kazu-board {...board}></kazu-board>`,
  angular: (choices) => `import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "${DEFINE}";

@Component({
  selector: "app-puzzle",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<kazu-board
${Object.keys(boardAttributes(choices))
  .map((name) => `    [attr.${name}]="board['${name}']"`)
  .join("\n")}
  ></kazu-board>\`,
})
export class PuzzleComponent {
  board = {
${object(choices, "    ")}
  };
}`,
};

/** The generator and the player of one of the twelve: their names, and the line that makes and mounts it. */
const played = (choices) => {
  const { name, call } = PLAYERS[choices.puzzle];
  const made = `generate${name}(${call(choices).join(", ")})`;
  return {
    make: `generate${name}`,
    mount: `mount${name}`,
    board: (host) => `mount${name}(${host}, { board: ${made}, language: "${choices.lang}" })`,
  };
};
const imports = (choices, from) => {
  const { make, mount } = played(choices);
  return `import { ${make} } from "${from.rules}";\nimport { ${mount} } from "${from.play}";`;
};
const inPackage = ({ puzzle }) => ({ rules: `${PACKAGE}/${puzzle}`, play: `${PACKAGE}/${puzzle}/play` });
const onCdn = ({ puzzle }) => ({ rules: `${CDN}${puzzle}-entry.js`, play: `${CDN}${puzzle}-play-entry.js` });

const player = {
  html: (choices) => `<div id="kazu" style="max-width: ${choices.size}px"></div>
<script type="module">
${imports(choices, onCdn(choices))
  .split("\n")
  .map((line) => `  ${line}`)
  .join("\n")}

  ${played(choices).board('document.querySelector("#kazu")')};
</script>`,
  module: (choices) => `${imports(choices, inPackage(choices))}

const host = document.querySelector<HTMLElement>("#kazu")!;
host.style.maxWidth = "${choices.size}px";
${played(choices).board("host")};`,
  react: (choices) => `${imports(choices, inPackage(choices))}
import { useEffect, useRef } from "react";

export function Puzzle() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const player = ${played(choices).board("host.current!")};
    return () => player.destroy();
  }, []);
  return <div ref={host} style={{ maxWidth: ${choices.size} }} />;
}`,
  vue: (choices) => `<script setup lang="ts">
${imports(choices, inPackage(choices))}
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

const host = useTemplateRef<HTMLDivElement>("host");
let player: ReturnType<typeof ${played(choices).mount}> | undefined;
onMounted(() => {
  player = ${played(choices).board("host.value!")};
});
onBeforeUnmount(() => player?.destroy());
</script>

<template>
  <div ref="host" style="max-width: ${choices.size}px"></div>
</template>`,
  svelte: (choices) => `<script lang="ts">
${imports(choices, inPackage(choices))
  .split("\n")
  .map((line) => `  ${line}`)
  .join("\n")}
  import { onMount } from "svelte";

  let host: HTMLDivElement;
  onMount(() => {
    const player = ${played(choices).board("host")};
    return () => player.destroy();
  });
</script>

<div bind:this={host} style="max-width: ${choices.size}px"></div>`,
  angular: (choices) => `import { afterNextRender, Component, type ElementRef, ViewChild } from "@angular/core";
${imports(choices, inPackage(choices))}

@Component({
  selector: "app-puzzle",
  standalone: true,
  template: \`<div #host style="max-width: ${choices.size}px"></div>\`,
})
export class PuzzleComponent {
  @ViewChild("host") host!: ElementRef<HTMLDivElement>;
  constructor() {
    afterNextRender(() => {
      ${played(choices).board("this.host.nativeElement")};
    });
  }
}`,
};

const iframe = (choices, base) => `<iframe
  src="${embedAddress(choices, base).replace(/&/g, "&amp;")}"
  title="Kazu: ${choices.puzzle}"
  width="${choices.size}"
  height="${frameHeight(choices)}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

export function snippet(kind, choices, base = SITE) {
  const made = fitted(choices);
  if (kind === "iframe") return iframe(made, base);
  return (BOARDS[made.puzzle] ? element : player)[kind](made);
}
