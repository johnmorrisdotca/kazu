---
title: React, Vue, Svelte and Angular
section: how-to
order: 16
description: Show a puzzle with the package's element in React, Vue, Svelte or Angular.
---

`<kazu-board>` is an ordinary custom element, so every framework can render it. Importing `element/define` registers it.

## React

`puzzle.tsx`

```tsx
import "@johnmorrisdotca/kazu/element/define";
import { createElement } from "react";

export function Puzzle() {
  return createElement("kazu-board", {
    kind: "number-place",
    grid: "9",
    level: "medium",
    seed: "2026",
    width: "480",
    lang: "en",
  });
}
```

Mount it as usual.

```tsx
import { createRoot } from "react-dom/client";
import { Puzzle } from "./puzzle";

createRoot(document.getElementById("app")!).render(<Puzzle />);
```

## Vue

`Puzzle.vue`

```vue
<script setup lang="ts">
import "@johnmorrisdotca/kazu/element/define";

const board = {
  kind: "number-place",
  grid: "9",
  level: "medium",
  seed: "2026",
  width: "480",
  lang: "en",
};
</script>

<template>
  <kazu-board v-bind="board"></kazu-board>
</template>
```

```ts no-check
import { createApp } from "vue";
import Puzzle from "./Puzzle.vue";

createApp(Puzzle).mount("#app");
```

Tell Vue that the tag is not one of its components.

```js no-check
import vue from "@vitejs/plugin-vue";

// `kazu-board` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "kazu-board" } } })],
};
```

## Svelte

`Puzzle.svelte` (Svelte 5)

```svelte
<script lang="ts">
  import "@johnmorrisdotca/kazu/element/define";

  const board = {
    kind: "number-place",
    grid: "9",
    level: "medium",
    seed: "2026",
    width: "480",
    lang: "en",
  };
</script>

<kazu-board {...board}></kazu-board>
```

```ts no-check
import { mount } from "svelte";
import Puzzle from "./Puzzle.svelte";

mount(Puzzle, { target: document.getElementById("app")! });
```

## Angular

`puzzle.component.ts`

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/kazu/element/define";

@Component({
  selector: "app-puzzle",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kazu-board
    [attr.kind]="board['kind']"
    [attr.grid]="board['grid']"
    [attr.level]="board['level']"
    [attr.seed]="board['seed']"
    [attr.width]="board['width']"
    [attr.lang]="board['lang']"
  ></kazu-board>`,
})
export class PuzzleComponent {
  board = {
    kind: "number-place",
    grid: "9",
    level: "medium",
    seed: "2026",
    width: "480",
    lang: "en",
  };
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { PuzzleComponent } from "./puzzle.component";

void bootstrapApplication(PuzzleComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

The package touches nothing in the page when it is imported where there is no page, so these components render on a server too. In Next.js's App Router the component file starts with `"use client"`.
