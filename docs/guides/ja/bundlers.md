---
title: Vite と webpack
section: how-to
order: 14
description: パッケージをインストールして、Vite や webpack のプロジェクトでパズルを表示します。
---

インストールします。

```sh
npm install @johnmorrisdotca/kazu
```

## Vite

ページです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kazu with Vite</title>
  </head>
  <body>
    <div id="kazu"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。Vite は設定なしでこのファイルをビルドします。

```ts no-check
import "@johnmorrisdotca/kazu/element/define";

const board = document.createElement("kazu-board");
for (const [name, value] of Object.entries({
  kind: "number-place",
  grid: "9",
  level: "medium",
  seed: "2026",
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.querySelector("#kazu")!.append(board);
```

## webpack

エントリーファイルです。DOM で要素を作るので、HTML は要りません。

```js no-check
import "@johnmorrisdotca/kazu/element/define";

const board = document.createElement("kazu-board");
for (const [name, value] of Object.entries({
  kind: "number-place",
  grid: "9",
  level: "medium",
  seed: "2026",
  width: "480",
  lang: "en",
}))
  board.setAttribute(name, value);
document.body.append(board);
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
