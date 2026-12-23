---
title: TypeScript と Node
section: how-to
order: 17
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋な関数なので、Node、Deno、Bun、Worker、ブラウザーのどこでも同じ結果になります。

```ts
import { checkKazu, generateKazu, type KazuPuzzle } from "@johnmorrisdotca/kazu";

const puzzle: KazuPuzzle = generateKazu("number-place", 9, "medium", 2026);
console.log(puzzle.givens.length, puzzle.solution.length);
console.log(checkKazu("number-place", 9, puzzle.givens, puzzle.solution).ok);

// @ts-expect-error a seed is a number, not a word
const wrong: number = puzzle.givens;
console.log(typeof wrong);
```

`@ts-expect-error` は、間違った型をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。パズルは種類、大きさ、むずかしさ、シードで保存し、同じパズルをもう一度作って、プレイヤーが送った答えを確かめます。

```mjs
// A server keeps a puzzle as its seed, makes it again, and checks an answer. No DOM, no browser globals.
import { checkKazu, generateKazu } from "@johnmorrisdotca/kazu";

const puzzle = generateKazu("number-place", 9, "medium", 2026);
const wrong = puzzle.solution.replace(/^./, (first) => (first === "1" ? "2" : "1"));
const check = (answer) => checkKazu("number-place", 9, puzzle.givens, answer).ok;
console.log(check(puzzle.solution), check(wrong));
```
