---
title: Embed in an iframe
section: how-to
order: 15
description: Put a puzzle on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It shows one puzzle, ready to play, and keeps it apart from your page's styles.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kazu in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/kazu/embed/?kind=number-place&amp;grid=9&amp;level=medium&amp;seed=2026&amp;width=480&amp;lang=en"
  title="Kazu: number-place"
  width="480"
  height="940"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `kind` | a number grid (`number-place`, `jigsaw`, `diagonal`, `sum-cages`, `more-or-less`, `towers`) or another puzzle (`akari`, `cross-sums`, `heyawake`, `hitori`, `juosan`, `loop`, `masyu`, `nurikabe`, `regions`, `ripple`, `shikaku`, `yajilin`) | `number-place` |
| `grid` | the cells on a side, or `3x2` and `2x3` for Juosan | the puzzle's usual size |
| `level` | `easy`, `medium`, `hard`, and `extra-hard` where the puzzle has it | `medium` |
| `seed` | a whole number from 1 | a number grid picks its own; another puzzle uses `2026` |
| `width` | pixels, from 200 to 2000 | the width of the frame |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `auto`, `light`, `dark` | `auto` |

## Notes

- Give the iframe a `title` and a size. A number grid's frame is its width plus 460 pixels, and another puzzle's is its width plus 360, and at least 760, which leaves room for the buttons and the credit line.
- The number grids read more keys: see [Native embeds](native-embeds.md).
