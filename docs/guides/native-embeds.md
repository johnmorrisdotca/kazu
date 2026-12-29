---
title: "Draw and embed the native players"
section: how-to
order: 6
description: "Use each family mount and keep display choices separate from rules."
---

## Mount the number grid

```ts no-run
import {generateKazu} from "@johnmorrisdotca/kazu";
import {mountKazu} from "@johnmorrisdotca/kazu/play";
const puzzle = generateKazu("number-place",4,"easy",42);
const host = document.createElement("div");document.body.append(host);
const board = mountKazu(host,{...puzzle,hints:"show",onSolve:detail=>console.log(detail.solved)});
console.log(board?.detail().progress);board?.destroy();
```

`mountKazu` returns `null` for an invalid setup. Family mounts use `{board:puzzle}` and their own option/handle types. Destroy every removed mount. SVG drawing is a separate entry; it returns an image rather than installing interactive controls.

## Build a puzzle for your page

In the [builder](https://johnmorrisdotca.github.io/kazu/builder.html), choose one of six number puzzles and check the preview. Use Grid for the number of cells on each side and Display size for the width on the page. For the same puzzle each time, set a seed or a date. Daily takes priority over Seed.

Under **The code**, choose Custom element, iframe, ES module, React 19, Vue, Svelte, Angular, Plain HTML or iframe URL. **Copy code** copies the selected tab. **Open the embed page** lets you try the puzzle on its own. **Copy a link to this puzzle** saves your choices and the selected tab in a link to the builder. **Start again** restores the starting choices.

For all eighteen puzzles, use **Put it in your page** in the [demo](https://johnmorrisdotca.github.io/kazu/).

Native events retain the original meaning, bubble and cross shadow roots. Frames forward JSON-safe detail; validate origin and the sending frame. A daily seed is resolved at mount time without a rollover timer. [The complete existing contract](../embeds.md) lists reflected properties, precedence, private host choices and frame validation. Every native demo has a Docs link following its selected language.
