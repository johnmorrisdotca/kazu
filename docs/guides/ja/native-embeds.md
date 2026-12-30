---
title: "標準プレイヤーの描画と埋め込み"
section: how-to
order: 6
description: "種類ごとの設置を使い、表示と規則を分けます。"
---

## 数字の盤を設置する

```ts no-run
import {generateKazu} from "@johnmorrisdotca/kazu";
import {mountKazu} from "@johnmorrisdotca/kazu/play";
const puzzle = generateKazu("number-place",4,"easy",42);
const host = document.createElement("div");document.body.append(host);
const board = mountKazu(host,{...puzzle,hints:"show",onSolve:detail=>console.log(detail.solved)});
console.log(board?.detail().progress);board?.destroy();
```

不正な設定には`mountKazu`が`null`です。専用の種類は`{board:puzzle}`と各自の型で設置します。撤去する盤面は破棄します。SVGは別入口で、画像を返し、操作を設置するものではありません。

## 自分のページに入れるパズルを作る

[ビルダー](https://johnmorrisdotca.github.io/kazu/builder.html)で6種類の数字パズルから1つを選び、プレビューで確認します。「盤の大きさ」で1辺のマスの数を、「表示の大きさ」でページに表示する幅を選びます。毎回同じ問題にするには、シードか日付を指定します。「日替わり」と「シード」の両方を指定すると、日替わりの設定が使われます。

**コード**で、カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URLのいずれかを選びます。**コードをコピー**で、選んだタブの内容をコピーできます。**埋め込みページを開く**と、パズルだけを表示して試せます。**このパズルへのリンクをコピー**で、設定と選んだタブを含むビルダーへのリンクをコピーできます。**最初からやり直す**を押すと、設定が初期値に戻ります。

18種類すべてのパズルから選ぶには、[デモ](https://johnmorrisdotca.github.io/kazu/)の**自分のページに入れる**を使います。

標準イベントは意味を保ち、Shadow DOMを越えて伝わります。iframeのdetailではoriginと送信元を確認します。日替わりの種は設置時に決まり、切替タイマーはありません。[従来の全仕様](../../embeds.md)にプロパティ、優先順、ホストの設定、フレームの検証があります。各デモのDocsは選択中の言語に従います。
