---
title: Plain HTML and CDNs
section: how-to
order: 13
description: Put a puzzle on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN registers the `<kazu-board>` element, and the element makes the puzzle its attributes name.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kazu from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kazu@2/dist/element-define.js"></script>
<kazu-board
  kind="number-place"
  grid="9"
  level="medium"
  seed="2026"
  width="480"
  lang="en"
></kazu-board>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kazu from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/kazu@2/dist/element-define.js"></script>
<kazu-board
  kind="number-place"
  grid="9"
  level="medium"
  seed="2026"
  width="480"
  lang="en"
></kazu-board>
  </body>
</html>
```

## Notes

- Use `<script type="module">`. The element is an ES module.
- The address names the major version (`@2`), so a release that changes what you use is one you choose.
- The same kind, size, level and seed always make the same puzzle.
- `<kazu-board>` draws the six number grids. The twelve other puzzles have a player each: the demo's "Put it in your page" writes the code for the one you choose.
