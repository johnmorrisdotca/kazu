---
title: iframe で埋め込む
section: how-to
order: 15
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つでパズルを置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。パズルが1つ表示されてそのまま遊べ、ページのスタイルとも切り離されます。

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

## URL の指定

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `kind` | 数字の盤（`number-place`、`jigsaw`、`diagonal`、`sum-cages`、`more-or-less`、`towers`）か、ほかのパズル（`akari`、`cross-sums`、`heyawake`、`hitori`、`juosan`、`loop`、`masyu`、`nurikabe`、`regions`、`ripple`、`shikaku`、`yajilin`） | `number-place` |
| `grid` | 1辺のマス数。じゅうさんは `3x2` か `2x3` | パズルごとの標準の大きさ |
| `level` | `easy`、`medium`、`hard`。一部のパズルは `extra-hard` も | `medium` |
| `seed` | 1以上の整数 | 数字の盤は自動で選びます。ほかのパズルは `2026` |
| `width` | ピクセル（200〜2000） | フレームの幅 |
| `lang` | `en`、`ja`、`fr` | `en` |
| `theme` | `auto`、`light`、`dark` | `auto` |

## 注意

- iframe には `title` と大きさを指定します。高さは、数字の盤なら幅に 460 ピクセル、ほかのパズルなら幅に 360 ピクセルを足した値（最低 760 ピクセル）です。ボタンとクレジットが入る高さです。
- 数字の盤は、ほかのキーも読みます。[標準プレイヤーの描画と埋め込み](native-embeds.md)を見てください。
