---
title: HTML と CDN
section: how-to
order: 13
description: jsDelivr か unpkg の script タグ1つで、ビルドなしのページにパズルを置きます。
---

ページにビルドは要りません。CDN のモジュールスクリプト1つで `<kazu-board>` 要素が登録され、その要素が属性で指定したパズルを作って表示します。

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

## 注意

- `<script type="module">` を使います。要素は ES モジュールです。
- URL でメジャーバージョン（`@2`）を指定するので、使い方が変わる新しい版には、自分で書き換えるまで切り替わりません。
- 種類、大きさ、むずかしさ、シードが同じなら、いつでも同じパズルになります。
- `<kazu-board>` が描くのは6種類の数字の盤です。ほかの12種類のパズルには、それぞれ専用の操作画面があります。デモの「自分のページに入れる」で、選んだパズルのコードを作れます。
