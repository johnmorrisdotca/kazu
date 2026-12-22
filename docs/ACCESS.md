# Access and languages / 対応状況

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Accessibility / アクセシビリティ

- **The board and the pad are named.** A drawn grid is an image with a label that says the puzzle and its size ("Sudoku puzzle, 9 by 9"), and the playable board is a labelled group with a description of its keys. Each number on the pad is a button named by its value, and one that is used up everywhere is named as done; Pencil is an `aria-pressed` button.
  **盤とパッドに名前があります。** 描いた盤は、パズルと大きさを示すラベル付きの画像です。遊べる盤は、キー操作の説明が付いたグループです。パッドの数字は値を名前にしたボタンで、使い切った数字はそう読み上げます。メモは `aria-pressed` のボタンです。
- **What happens is spoken.** A line under the board and a second line for announcements are polite live regions, so the result of a Hint (which cell, and the rule that says so), a Check (how many cells are wrong) and a solved puzzle are heard without moving focus.
  **起きたことを読み上げます。** 盤の下の行と通知用の行は、割り込まないライブリージョンです。ヒント、確認の結果、解けたことがフォーカスを移さずに分かります。
- **The keyboard plays everything.** The board is one tab stop; the arrows move between cells, a number writes (Shift writes a pencil mark), Backspace empties a cell, N turns Pencil on or off, Ctrl or Cmd with Z undoes, and Escape lets the cell go. The pad and the buttons are native buttons, reached with Tab.
  **キーボードですべて操作できます。** 盤は Tab キーで止まる場所が1つだけです。矢印でマスを移動し、数字で入力し（Shift でメモ）、Backspace で消し、N でメモを切り替え、Ctrl か Cmd と Z で元に戻し、Escape で選択を外します。パッドとボタンはブラウザー標準のボタンです。
- **Touch targets.** Every key and button on the pad is at least 44 pixels square, and the board is one steady square that fits a phone at 390 pixels, so nothing moves as numbers are written.
  **タッチする部分の大きさ。** パッドのキーとボタンは44ピクセル角以上です。盤は390ピクセル幅のスマートフォンに収まる一定の正方形で、入力しても何も動きません。
- **No colour on its own.** A cell that breaks a rule is washed red and its number is red; a printed number, one the player wrote and a pencil mark differ in weight and size as well as in colour; a Hint's cell and the chosen cell's row and column are washes, not the only sign of anything. A player who cannot see colour can still turn on Check, which says how many cells are wrong.
  **色だけに頼りません。** ルールに反するマスは背景と数字が赤くなります。印刷された数字、書いた数字、メモは、色に加えて太さと大きさも違います。ヒントのマスや、選んだマスの行と列は背景の色で示しますが、それだけが手がかりになるものはありません。色が分からない場合も、確認を使えば誤りの数が分かります。
- **No motion and no sound.** Nothing in the puzzles animates and nothing makes a sound, so there is nothing for `prefers-reduced-motion` to change.
  **動きと音はありません。** `prefers-reduced-motion` で変える必要のあるものはありません。
- **Light and dark** follow the page, and every colour is a custom property (see [Theming](REFERENCE.md#theming--テーマ)); the colour pairs have not been measured against WCAG contrast ratios.
  **ライトとダーク**はページに従い、色はすべてカスタムプロパティです。色の組み合わせのコントラスト比は、WCAG の基準ではまだ測っていません。
- **The puzzles with a page of their own** (Hitori, Loop, Masyu, Yajilin, Shikaku, Akari and the rest) label their cells or edges as buttons ("cell 2, column 3: shaded"), keep one tab stop with the arrows to move, and say their state in a `status` line. How complete the keyboard play is differs from puzzle to puzzle, and has not been audited as the number puzzles' has.
  **専用ページのあるパズル**は、マスや辺を名前付きのボタンにし、Tab キーで止まる場所は1つで、中は矢印キーで移動し、状態を `status` の行で伝えます。キーボード操作の完成度はパズルごとに違い、数字パズルのような点検はしていません。
- **Not yet.** The Japanese has not been read by a native reader (see [Languages](#languages--言語)).
  **まだできていないこと。** 日本語は、母語とする人の確認をまだ受けていません。

## Browser support / 対応ブラウザー

Any browser with ES2020 modules, custom elements and CSS `aspect-ratio`: Chrome and Edge 88, Safari 15, Firefox 89, all from 2021 on. The element draws in the page's own DOM, with no shadow DOM and no CSS the page cannot reach. The demo is played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width; Firefox is not in that run. The package itself (everything but the drawing and the page) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested.

ES2020 モジュール、カスタム要素、CSS の `aspect-ratio` に対応するブラウザー（Chrome と Edge 88、Safari 15、Firefox 89 以降）で動きます。要素はシャドウ DOM を使わずページの DOM に描きます。デモは Chromium でスマートフォン幅（タッチ）とパソコン幅、WebKit でスマートフォン幅を確かめています。Firefox は含みません。描画とページ以外の部分は DOM が不要で、Node 22 以降で動きます（CI は22と24）。Deno と Bun は確かめていません。

## Languages / 言語

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's, and followed when the page's `lang` changes. The demo's chooser has English and Japanese and follows the browser on a first visit; its builder and embed page also offer French. The words (`KAZU_STRINGS`), names and rules (`KAZU_NAMES`) and size names are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every board string is listed beside its English in [docs/strings-ja.md](strings-ja.md) and [docs/strings-fr.md](strings-fr.md), with an [issue template](https://github.com/johnmorrisdotca/kazu/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own, passed beside these.

英語、日本語、フランス語に対応し、`language` オプション、ホストやページの `lang` で選びます。ページの `lang` が変われば追従します。デモは英語と日本語で、初回はブラウザーの設定に従います。ビルダーと埋め込みのページはフランス語も選べます。文言、名前、ルール、大きさの名前は3言語すべてにあります。**日本語とフランス語は、母語とする人の確認をまだ受けていません。修正を歓迎します。** 盤の文言は英語と並べて [docs/strings-ja.md](strings-ja.md) と [docs/strings-fr.md](strings-fr.md) にあり、直すための [issue テンプレート](https://github.com/johnmorrisdotca/kazu/issues/new?template=fix-a-translation.md)があります。自分で用意した文言の表を渡せば、ほかの言語も使えます。
