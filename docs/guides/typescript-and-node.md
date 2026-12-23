---
title: TypeScript and Node
section: how-to
order: 17
description: Use the package's types and run its rules on a server with no DOM.
---

The TypeScript types come with the package. The rules are pure functions, so they give the same result in Node, Deno, Bun, a worker or a browser.

```ts
import { checkKazu, generateKazu, type KazuPuzzle } from "@johnmorrisdotca/kazu";

const puzzle: KazuPuzzle = generateKazu("number-place", 9, "medium", 2026);
console.log(puzzle.givens.length, puzzle.solution.length);
console.log(checkKazu("number-place", 9, puzzle.givens, puzzle.solution).ok);

// @ts-expect-error a seed is a number, not a word
const wrong: number = puzzle.givens;
console.log(typeof wrong);
```

`@ts-expect-error` shows that the compiler refuses the wrong type.

## On a server

A server needs no DOM. Keep a puzzle as its kind, size, level and seed, make it again, and check the answer a player sends.

```mjs
// A server keeps a puzzle as its seed, makes it again, and checks an answer. No DOM, no browser globals.
import { checkKazu, generateKazu } from "@johnmorrisdotca/kazu";

const puzzle = generateKazu("number-place", 9, "medium", 2026);
const wrong = puzzle.solution.replace(/^./, (first) => (first === "1" ? "2" : "1"));
const check = (answer) => checkKazu("number-place", 9, puzzle.givens, answer).ok;
console.log(check(puzzle.solution), check(wrong));
```
