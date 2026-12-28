<p align="center"><a href="https://johnmorrisdotca.github.io/kazu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/thumbnail.png" alt="Kazu: a Sudoku, a Killer Sudoku, a Futoshiki and a Skyscrapers puzzle, each part filled in." width="1200"></picture></a></p>

<h1 align="center">Kazu <sub>数</sub> — Sudoku and grid number puzzles</h1>

<p align="center"><strong>Grid number and logic puzzles for JavaScript and TypeScript.</strong><br>
Sudoku (4×4 to a 25×25 Colossus), Jigsaw, Diagonal and Killer Sudoku, Futoshiki, Skyscrapers, Shikaku, Hitori, Nurikabe, Akari, Juosan, Loop, Masyu, Yajilin, Ripple Effect, Cross Sums, Regions and Heyawake. Dedicated typed engines, independently checked puzzles, SVG drawing, saved progress, and English and Japanese players for touch, mouse and keyboard. No runtime dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript で使える、マス目を使う数字パズルと論理パズルです。</strong><br>
ナンプレ（4×4 から 25×25 のコロッサスまで）、変形ナンプレ、対角ナンプレ、サムナンプレ、不等式、摩天楼、四角に切れ、ひとりにしてくれ、ぬりかべ、美術館、縦横さん、スリザーリンク、ましゅ、ヤジリン、波及効果、カックロ、フィルオミノ、へやわけ。パズルごとの型付きエンジン、独立に確かめた問題、SVG の描画、進み具合の保存に加え、タッチ、マウス、キーボードで遊べる英語と日本語のプレイヤーがあります。実行時の依存関係はありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kazu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kazu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kazu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kazu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/kazu/docs/api/main/index.html"><img alt="78.9 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-78.9%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kazu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kazu/"><strong>Play a puzzle →</strong></a> · <a href="https://johnmorrisdotca.github.io/kazu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/kazu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/kazu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, with a 9×9 Killer Sudoku part filled in: the page header with the language chooser, Docs, the API reference link, five cloth patches and the Help switch, the choices of puzzle, size and level, then the board on green felt with dashed cages and their sums, the chosen cell and its row, column and box washed in colour, the number pad and the Undo, Pencil, Hint and Check buttons" width="600">
</picture>
<br><em>The demo on a desk: a Killer Sudoku part filled in.</em>
<br><em>パソコンでのデモです。サムナンプレを途中まで埋めたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: a 6×6 Skyscrapers puzzle part filled in, with the clues round the edge, the number pad from 1 to 6, the buttons 元に戻す, メモ, ヒント and 確かめる, and the line マスをタップして、数字を選びます, then the first of the settings under it" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでは、日本語で、端末のライトまたはダーク設定に合わせて表示されます。</em>
</td>
</tr>
</table>

Kazu is a family of grid puzzles: number placement, regions, shading, lights and loops. Each puzzle has its own rules and engine. The original number puzzles are
played at [itsutsu.com](https://itsutsu.com), which this package was taken out of, and in
[the demo](https://johnmorrisdotca.github.io/kazu/), with nothing to install.

Kazu はマス目のパズルのシリーズです。数字を入れる、領域に分ける、マスを塗る、明かりを置く、輪を作るパズルがあります。パズルごとにルールとエンジンが分かれています。元になった数字パズルは、切り出し元の [itsutsu.com](https://itsutsu.com) と、インストール不要の[デモ](https://johnmorrisdotca.github.io/kazu/)で遊べます。

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/kazu
```

```ts
import { checkKazu, countKazuSolutions, generateKazu, hintKazu } from "@johnmorrisdotca/kazu";

const puzzle = generateKazu("sum-cages", 9, "medium", 42);   // a Killer Sudoku: the same one in every browser, for ever
countKazuSolutions("sum-cages", 9, puzzle.givens);            // 1: exactly one answer
checkKazu("sum-cages", 9, puzzle.givens, puzzle.solution);    // { ok: true }, read in O(cells)

const sudoku = generateKazu("number-place", 9, "easy", 7);
hintKazu("number-place", 9, sudoku.givens, new Array(81).fill(0));
// { cell: 2, value: 8, why: "only-number", replaces: false }: which cell, what goes in it, and why
```

And in a page, a puzzle to play, by touch, mouse and keyboard, with nothing else to set up:

ページには、次のように書くだけで、タッチ、マウス、キーボードで遊べるパズルを置けます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kazu@2/dist/element-define.js"></script>
<kazu-board kind="number-place" size="9" level="medium" seed="7"></kazu-board>
```

## Who it is for / こんな方に

<!-- moved: docs/PROJECT.md -->

Puzzle sites, puzzle makers and pages that just want a grid: [who it is for](docs/PROJECT.md#who-it-is-for--こんな方に).

パズルのサイト、パズルを作る方、パズルの盤だけを置きたいページに向いています。[こんな方に](docs/PROJECT.md#who-it-is-for--こんな方に)をご覧ください。

## Features / 特長

- **Six number puzzles, three levels.** Sudoku (4×4, 6×6, 9×9, a 16×16 Giant and a 25×25 Colossus), Jigsaw, Diagonal and Killer Sudoku, Futoshiki and Skyscrapers, each at `easy`, `medium` and `hard`, named by kebab-case keys. Shikaku and Juosan use dedicated rectangle and territory models.
  **6種類の数字パズル、3段階の難しさ。** ナンプレ、変形ナンプレ、対角ナンプレ、サムナンプレ、不等式、摩天楼を、それぞれ `easy`、`medium`、`hard` で作れます。四角に切れには長方形の、縦横さんには領域の専用モデルがあります。
- **Four levels on the grid puzzles.** Shikaku, Akari, Loop, Hitori, Regions and Cross Sums each make `easy`, `medium`, `hard` and `extra-hard` boards, at three or more sizes each, every one with exactly one answer and rated by what a person must do to solve it: [Levels of the grid puzzles](docs/PUZZLES.md#levels-of-the-grid-puzzles).
  **マス目のパズルは4段階。** 四角に切れ、美術館、スリザーリンク、ひとりにしてくれ、フィルオミノ、カックロは、3つ以上の大きさで4段階の問題を作ります。どれも解は1つで、人が解くのに必要な手順で難しさを決めます。詳しくは[マス目のパズルの難しさ](docs/PUZZLES.md#levels-of-the-grid-puzzles)をご覧ください。
- **Exactly one answer.** A generator makes puzzles from a seed, and a solver that counts answers confirms there is one. The same kind, size, level and seed make the same puzzle in every browser and every Node, for ever.
  **解は必ず1つ。** 生成器はシードから問題を作り、解を数えるソルバーが1つであることを確かめます。種類、大きさ、難しさ、シードが同じなら、どのブラウザーや Node でもずっと同じ問題です。
- **A check a server can trust.** `checkKazu` reads a finished grid in O(cells), with no search, and says the first thing wrong in words.
  **サーバーでも信頼できる答え合わせ。** `checkKazu` は埋めた盤を探索せずに O(cells) で読み、最初の誤りを言葉で返します。
- **A hint that is a reason.** Which cell to fill next, with the rule that says so (a cell with one number left, a number with one place left), never built on a wrong entry.
  **理由のあるヒント。** 次に埋めるマスを、根拠のルールと一緒に示します。誤った入力を土台にすることはありません。
- **Puzzles and runs as short strings**, so a game half done, its pencil marks and its steps can be kept in a database column.
  **問題と途中経過は短い文字列**になるので、メモや手順も含めてデータベースの列に保存できます。
- **Drawn as SVG text**, in an entry of its own: a server that only checks answers never loads the drawing.
  **SVG の文字列で描画**します。専用のエントリーなので、答えを確かめるだけのサーバーは描画を読み込みません。
- **Played in any page** by touch, mouse and keyboard, with pencil marks, Undo, Hint, Check and a clock, as one function call (`mountKazu`) or one tag (`<kazu-board>`).
  **どのページでも遊べます。** タッチ、マウス、キーボードに対応し、関数1回（`mountKazu`）かタグ1つ（`<kazu-board>`）で置けます。
- **English, Japanese and French** in the words, names and rules; the demo in English and Japanese.
  文言、名前、ルールは**英語、日本語、フランス語**、デモは英語と日本語です。
- **No dependencies**, no network requests, no sound, no animation, and nothing stored outside the page it is in.
  **依存関係はありません。** 通信、音、アニメーションはなく、置いたページの外には何も保存しません。

### What's in it / 収録パズルの画面

Each picture is the real puzzle, drawn and played by the package and taken from [the demo](https://johnmorrisdotca.github.io/kazu/) with `pnpm screenshots:readme`, in light and dark. Every puzzle is the same seed each time, and the number puzzles are part filled in by tapping, as a person plays.

どの画像も、パッケージが描いて操作した実際のパズルです。[デモ](https://johnmorrisdotca.github.io/kazu/)から `pnpm screenshots:readme` でライトとダークの両方を撮っています。どの問題も毎回同じシードで、数字パズルは人が遊ぶようにタップして途中まで埋めています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/sudoku-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/sudoku-desk-light.webp" alt="Sudoku, 9×9, on a desk part filled in: the 3×3 boxes marked by heavy lines, printed numbers in black, the player's numbers in blue, the chosen cell washed in yellow and its row, column and box in beige, the number pad 1 to 9 and the Undo, Pencil, Hint and Check buttons" width="300">
</picture>
<br><em><strong>Sudoku.</strong> 4×4 to a 25×25 Colossus, three levels, exactly one answer.</em>
<br><em><strong>ナンプレ。</strong> 4×4 から 25×25 のコロッサスまで、3段階で、解は1つです。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/jigsaw-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/jigsaw-desk-light.webp" alt="A 7×7 Jigsaw Sudoku on a desk, part filled in: irregular regions marked by heavy lines in place of boxes, numbers 1 to 7 in black and blue, the chosen cell washed yellow, and the number pad 1 to 7 under the board" width="300">
</picture>
<br><em><strong>Jigsaw.</strong> The boxes are irregular regions, each joined and none a row or a column.</em>
<br><em><strong>変形ナンプレ。</strong> ブロックがいびつな領域です。どれもひとつながりで、行や列そのものではありません。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/diagonal-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/diagonal-desk-light.webp" alt="A 9×9 Diagonal Sudoku on a desk, part filled in: the two long diagonals shaded in beige, printed and written numbers, the number pad and the buttons under the board" width="300">
</picture>
<br><em><strong>Diagonal.</strong> The two long diagonals hold each number once too.</em>
<br><em><strong>対角ナンプレ。</strong> 2本の対角線にも、各数字が1回ずつ入ります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/killer-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/killer-desk-light.webp" alt="A 6×6 Killer Sudoku on a desk, part filled in: dashed cages each with its sum in the corner, large numbers in black and blue, the chosen cell washed yellow, and the number pad 1 to 6" width="300">
</picture>
<br><em><strong>Killer Sudoku.</strong> Dashed cages each add to their sum and repeat nothing.</em>
<br><em><strong>サムナンプレ。</strong> 点線の囲みは合計が決まっていて、中で数字は重なりません。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/futoshiki-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/futoshiki-desk-light.webp" alt="A 5×5 Futoshiki on a desk, part filled in: numbers 1 to 5 with small less-than and greater-than marks between some cells, and the number pad 1 to 5 under the board" width="300">
</picture>
<br><em><strong>Futoshiki.</strong> Every mark between two cells must be true.</em>
<br><em><strong>不等式。</strong> マスの間の不等号がすべて正しくなるようにします。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/skyscrapers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/skyscrapers-desk-light.webp" alt="A 5×5 Skyscrapers puzzle on a desk, part filled in: numbers 1 to 5 in the grid, brown clue numbers round the edge saying how many towers show from there, and the number pad" width="300">
</picture>
<br><em><strong>Skyscrapers.</strong> A clue is how many towers show from there; a taller one hides those behind it.</em>
<br><em><strong>摩天楼。</strong> 外の数字は、そこから見える塔の数です。高い塔は後ろの塔を隠します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/shikaku-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/shikaku-desk-light.webp" alt="A 7×7 Shikaku board on a desk: a grid with numbers 12, 6, 4, 3 and others in some cells, and the buttons Undo, Remove selected rectangle, Cancel, Check, Hint and Restart under it" width="300">
</picture>
<br><em><strong>Shikaku.</strong> Divide the board into rectangles, each holding one number equal to its area.</em>
<br><em><strong>四角に切れ。</strong> 面積と同じ数字を1つずつ含む長方形に、盤を分けます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hitori-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/hitori-desk-light.webp" alt="A 5×5 Hitori board on a desk: rows of numbers 1 to 5 in boxed cells, one cell shaded black and the others white, and the buttons Undo, Check, Hint and Restart under it" width="300">
</picture>
<br><em><strong>Hitori.</strong> Shade squares so that no number repeats in a row or column, with the unshaded squares in one piece.</em>
<br><em><strong>ひとりにしてくれ。</strong> 行や列で数字が重ならないようにマスを塗り、白マスは1つにつなげます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/nurikabe-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/nurikabe-desk-light.webp" alt="A 5×5 Nurikabe board on a desk: an almost empty grid with the numbers 1, 6, 2 and 3 in some cells, one shaded black, and the buttons Undo, Check, Hint and Restart under it" width="300">
</picture>
<br><em><strong>Nurikabe.</strong> Original 5×5 puzzles, each proved to have exactly one solution.</em>
<br><em><strong>ぬりかべ。</strong> 独自の5×5の問題で、どれも解が1つであることを証明しています。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/akari-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/akari-desk-light.webp" alt="A 7×7 Akari board on a desk: black squares with numbers 1, 2, 3, 0 and others, and pale white squares, with the line No rule conflicts so far and the buttons Undo, Check, Hint, Restart and Just the board" width="300">
</picture>
<br><em><strong>Akari.</strong> Light every white square with bulbs that cannot see each other.</em>
<br><em><strong>美術館。</strong> 電球どうしが照らし合わないように、すべての白マスを照らします。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/juosan-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/juosan-desk-light.webp" alt="A 3×2 Juosan board on a desk: two territories, each with the number 3 in its corner, empty cells to fill with a horizontal or vertical mark, and the buttons under it" width="300">
</picture>
<br><em><strong>Juosan.</strong> Each cell takes a horizontal or a vertical mark, and a territory clue is the difference between the counts.</em>
<br><em><strong>縦横さん。</strong> 各マスに横線か縦線を引きます。領域の数字は2つの本数の差です。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/loop-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/loop-desk-light.webp" alt="A 7×7 Loop board on a desk: a grid of dots with numbers 1, 2 and 3 in some squares and lines laid along some edges, and the buttons Undo, Check, Hint, Restart and Just the board" width="300">
</picture>
<br><em><strong>Loop.</strong> One closed loop along the edges, each number counting the edges of its square the loop uses.</em>
<br><em><strong>スリザーリンク。</strong> 辺に沿って輪を1つ作ります。数字は、そのマスの辺のうち輪が通る本数です。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/masyu-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/masyu-desk-light.webp" alt="A 5×5 Masyu board on a desk: a grid of dots with white and black pearls placed on some of them, and the buttons Undo, Hint, Check and Restart under it" width="300">
</picture>
<br><em><strong>Masyu.</strong> One loop through every pearl: straight through a white one, turning at a black one.</em>
<br><em><strong>ましゅ。</strong> すべての玉を通る輪を1つ作ります。白玉ではまっすぐ通り、黒玉では曲がります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/yajilin-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/yajilin-desk-light.webp" alt="A 5×5 Yajilin board on a desk: arrows with counts in some cells, a Line and Shade choice above the grid, and the buttons Undo, Hint, Check and Restart under it" width="300">
</picture>
<br><em><strong>Yajilin.</strong> Arrow counts, black cells that never touch, and one loop through every other empty cell.</em>
<br><em><strong>ヤジリン。</strong> 矢印の数に合わせて、黒マスが隣り合わないように塗り、残りの空きマスをすべて通る輪を作ります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/ripple-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/ripple-desk-light.webp" alt="A 9×9 Ripple Effect board on a desk: rooms outlined by heavy lines holding printed numbers, a row of number buttons 1 to 9 and the buttons Undo, Check, Hint, Restart and Just the board" width="300">
</picture>
<br><em><strong>Ripple Effect.</strong> Each room holds 1 to its size once, and equal numbers in a line are further apart than the number.</em>
<br><em><strong>波及効果。</strong> 各部屋に1から部屋のマス数までの数字を1回ずつ入れます。同じ行や列の同じ数字は、間をその数字以上のマスだけ空けます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/cross-sums-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/cross-sums-desk-light.webp" alt="A Cross Sums board on a desk: a crossword of black cells with diagonal clue sums and white cells to fill with the digits 1 to 9, a row of buttons for the digits below it" width="300">
</picture>
<br><em><strong>Cross Sums.</strong> Fill the white cells so that every across and down run adds to its clue without repeating a digit.</em>
<br><em><strong>カックロ。</strong> 縦と横の各列が、数字を重ねずにヒントの合計になるように白マスを埋めます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/regions-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/regions-desk-light.webp" alt="A 6×6 Regions board on a desk: a grid with faint numbers 1 to 6 in some cells and a row of number buttons under it with the line Keep filling the empty cells" width="300">
</picture>
<br><em><strong>Regions.</strong> Each connected group of one number is exactly that many cells, and equal groups never touch.</em>
<br><em><strong>フィルオミノ。</strong> つながった同じ数字は、ちょうどその数だけのマスになります。同じ大きさの領域は接しません。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/heyawake-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kazu/main/docs/images/heyawake-desk-light.webp" alt="A 5×4 Heyawake board on a desk: rooms outlined by heavy lines, each with a count of black cells (0, 1 or 2), and the buttons Undo, Check, Hint and Restart under it" width="300">
</picture>
<br><em><strong>Heyawake.</strong> Black cells that never touch, white cells that stay connected, and no white run through more than two rooms.</em>
<br><em><strong>へやわけ。</strong> 黒マスは隣り合わず、白マスはつながり、白の直線は3部屋以上にまたがりません。</em>
</td>
</tr>
</table>

[Build a seeded or daily puzzle embed](https://johnmorrisdotca.github.io/kazu/builder.html). Use `grid` and `daily` for the puzzle, `size` and `width` for display, and `theme` and `label` for presentation. The [embed guide](docs/embeds.md) covers properties and event messages.

[シードや日付で決まるパズルの埋め込みを作れます](https://johnmorrisdotca.github.io/kazu/builder.html)。問題は `grid` と `daily`、表示は `size` と `width`、見せ方は `theme` と `label` で指定します。プロパティとイベントのメッセージは[埋め込みガイド](docs/embeds.md)にあります。

## Use it in your project / プロジェクトで使う

Kazu is three things, each usable without the others: **the puzzles** (making, solving, checking and hinting, as plain functions over strings), **the drawing** (SVG text), and **the page** (a mounted board or a tag). The table under [The element](docs/PLAYING.md#the-element) says which entry holds which. The examples are one puzzle each time, written in `number-place` at 9×9.

Kazu は3つの部分からなり、それぞれ単独で使えます。**パズル**（作る、解く、確かめる、ヒントを出す、文字列を扱う関数）、**描画**（SVG の文字列）、**ページ**（配置した盤やタグ）です。どのエントリーに何があるかは [The element](docs/PLAYING.md#the-element) の表にあります。例はすべて 9×9 の `number-place` です。

### Install under another name / 別の名前でインストールする

```sh
npm install sudoku@npm:@johnmorrisdotca/kazu
```

```ts no-check
import { KAZU_KINDS } from "sudoku";
console.log(KAZU_KINDS);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/kazu
pnpm add @johnmorrisdotca/kazu
yarn add @johnmorrisdotca/kazu
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler loads the tag from a CDN (`@2` is the major version).

ES モジュール専用で、型定義を同梱しています。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでは、タグを CDN から読み込みます（`@2` はメジャーバージョンです）。

The [demo](https://johnmorrisdotca.github.io/kazu/) has a "Put it in your page" panel: choose any of the eighteen puzzles and copy the code for a script tag, a module, React, Vue, Svelte, Angular or an iframe.

[デモ](https://johnmorrisdotca.github.io/kazu/)の「自分のページに入れる」では、18 種類のパズルから選んで、script タグ、モジュール、React、Vue、Svelte、Angular、iframe のコードをコピーできます。

### A bundler, and a framework / バンドラーとフレームワーク

`import "@johnmorrisdotca/kazu/element/define"` once, in code that runs in the browser, and `<kazu-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change, and it speaks through DOM events (`kazu-change`, `kazu-hint`, `kazu-check`, `kazu-solve`) that carry a `detail`.

ブラウザーで動くコードで `import "@johnmorrisdotca/kazu/element/define"` を一度実行すると、`<kazu-board>` はほかのタグと同じように使えます。タグはページの DOM に描くので、ページの CSS が効きます。属性を変えると読み直し、`detail` を持つ DOM イベント（`kazu-change`、`kazu-hint`、`kazu-check`、`kazu-solve`）で知らせます。

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/kazu/element/define";

export function Puzzle({ seed, onSolved }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => onSolved(event.detail.elapsedMs);
    board.current?.addEventListener("kazu-solve", listen);
    return () => board.current?.removeEventListener("kazu-solve", listen);
  }, [onSolved]);
  return <kazu-board ref={board} kind="number-place" size="9" level="medium" seed={String(seed)} />;
}
```

```vue
<!-- Vue 3: tell the compiler the tag is not a Vue component -->
<script setup>
import "@johnmorrisdotca/kazu/element/define";
defineProps({ seed: Number });
</script>
<template>
  <kazu-board kind="number-place" size="9" level="medium" :seed="seed" @kazu-solve="(event) => console.log(event.detail.elapsedMs)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("kazu-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/kazu/element/define";
  let { seed } = $props();
  let board;
  $effect(() => {
    const listen = (event) => console.log(event.detail.elapsedMs);
    board.addEventListener("kazu-solve", listen);
    return () => board.removeEventListener("kazu-solve", listen);
  });
</script>
<kazu-board bind:this={board} kind="number-place" size="9" level="medium" seed={seed}></kazu-board>
```

Server use, a CDN tag, Angular and more recipes are in [Using Kazu](docs/USING.md).

サーバーでの利用、CDN のタグ、Angular などの例は[使い方の詳細](docs/USING.md)にあります。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例もそのままコピーして動かせます。TypeScript の例は、ビルドしたパッケージを使って CI で実行しています（`pnpm test:readme`）。表示している出力は実際の結果です。

### A puzzle on a page with no script of your own / スクリプトを書かずにページに置く

Save this as a file and open it: a Killer Sudoku for touch, mouse and keyboard, with a number pad, pencil marks, Undo, Hint, Check and a clock. The tag registers itself when its module is imported, and `@2` is the major version.

ファイルに保存して開くと、サムナンプレをタッチ、マウス、キーボードで遊べます。数字パッド、メモ、元に戻す、ヒント、確かめる、時計があります。モジュールをインポートするとタグが登録されます。`@2` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Killer Sudoku</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kazu@2/dist/element-define.js"></script>
<kazu-board kind="sum-cages" size="9" level="medium" seed="42"></kazu-board>
<p id="said"></p>
<script>
  const board = document.querySelector("kazu-board");
  board.addEventListener("kazu-solve", (event) => {
    document.getElementById("said").textContent = `Solved in ${Math.round(event.detail.elapsedMs / 1000)} s${event.detail.helped ? ", with help" : ""}`;
  });
</script>
```

### Make a puzzle, count its answers, check one / 問題を作り、解を数えて確かめる

A kind, a size, a level and a seed make the same puzzle in every browser and every Node, for ever. The solver counts the answers, so a generated puzzle has exactly one, and `checkKazu` reads a finished grid in O(cells), with no search, and says the first thing wrong in words.

種類、大きさ、難しさ、シードが同じなら、どのブラウザーや Node でもずっと同じ問題になります。ソルバーが解を数えるので、生成した問題の解は1つです。`checkKazu` は埋めた盤を探索なしで読み、最初の誤りを言葉で返します。

```ts
import { checkKazu, countKazuSolutions, generateKazu } from "@johnmorrisdotca/kazu";

const puzzle = generateKazu("sum-cages", 9, "medium", 42);        // a Killer Sudoku
console.log(puzzle.givens.length, "characters of givens;", puzzle.solution.length, "cells in the answer");
console.log("answers:", countKazuSolutions("sum-cages", 9, puzzle.givens));
console.log(checkKazu("sum-cages", 9, puzzle.givens, puzzle.solution));
console.log(checkKazu("sum-cages", 9, puzzle.givens, puzzle.solution.replace(/^./, (first) => (first === "1" ? "2" : "1"))));
```

```text
224 characters of givens; 81 cells in the answer
answers: 1
{ ok: true }
{ ok: false, reason: 'row 1 repeats a number' }
```

### A hint that is a reason / 理由のあるヒント

`hintKazu` reasons from what is right on the grid so far, one step at a time, as a person does, and says which rule makes the next cell certain.

`hintKazu` は、そこまでの正しい入力をもとに、人と同じように一手ずつ考え、次のマスが決まる理由のルールを示します。

```ts
import { generateKazu, hintKazu } from "@johnmorrisdotca/kazu";

const sudoku = generateKazu("number-place", 9, "easy", 7);
const empty = new Array(81).fill(0);                              // nothing written yet
const hint = hintKazu("number-place", 9, sudoku.givens, empty)!;
console.log(`cell ${hint.cell} takes ${hint.value}: ${hint.why}`);
```

```text
cell 2 takes 8: only-number
```

### Keep a run as a short string / 途中経過を短い文字列で保存する

A game half done, as one character a cell, fits in a database column; `kazuHash` is a fingerprint of the puzzle it belongs to.

途中の状態は1マス1文字なので、データベースの列に収まります。`kazuHash` はその問題の指紋です。

```ts
import { decodeCells, decodeRun, encodeRun, generateKazu, kazuHash } from "@johnmorrisdotca/kazu";

const small = generateKazu("number-place", 4, "easy", 3);
const run = encodeRun(decodeCells(small.givens, 4)!);
console.log(run, "->", decodeRun(run, 4)!.join(""), "| puzzle", kazuHash(small.givens));
```

```text
....1.4231244..3 -> 0000104231244003 | puzzle 9f50bd47
```

More examples (levels, SVG, the other engines, scripting and colours) are in [Using Kazu](docs/USING.md#more-examples--そのほかの例).

難しさ、SVG、ほかのエンジン、スクリプト操作、色の例は[使い方の詳細](docs/USING.md#more-examples--そのほかの例)にあります。

## The puzzles / パズルの種類

<!-- moved: docs/MAKING.md -->

Each kind's key, names, sizes and rules are in [The puzzles](docs/MAKING.md#the-puzzles--パズルの種類).

各パズルのキー、名前、大きさ、ルールは[パズルの種類](docs/MAKING.md#the-puzzles--パズルの種類)にあります。

## Making, solving and checking / 作る、解く、確かめる

<!-- moved: docs/MAKING.md -->

Seeds, solving, checking, short strings and hints are in [Making, solving and checking](docs/MAKING.md#making-solving-and-checking--作る解く確かめる).

シード、解く、確かめる、短い文字列、ヒントについては[作る、解く、確かめる](docs/MAKING.md#making-solving-and-checking--作る解く確かめる)をご覧ください。

## Drawing a puzzle / パズルを描く

<!-- moved: docs/DRAWING.md -->

`drawKazu(kind, size, givens, options)` returns SVG text for any of the puzzles, with its printed numbers and whatever has been written, and nothing to load. [Drawing a puzzle](docs/DRAWING.md#drawing-a-puzzle) has the options, the classes and data attributes to style it, and `kazuGeometry`.

`drawKazu(kind, size, givens, options)` は、どのパズルも印刷された数字と書き込みを含む SVG の文字列にして返します。ほかに読み込むものはありません。オプション、装飾用のクラスとデータ属性、`kazuGeometry` は [Drawing a puzzle](docs/DRAWING.md#drawing-a-puzzle) にあります。

## Playing it in a page / ページで遊ぶ

<!-- moved: docs/PLAYING.md -->

`mountKazu` plays a puzzle in any element by touch, mouse and keyboard, with a number pad, pencil marks, Undo, Hint, Check and a clock; `<kazu-board>` is the same as a tag. [Playing it in a page](docs/PLAYING.md#playing-it-in-a-page) has the options, the keys, the events and the table of entries.

`mountKazu` は、任意の要素でパズルをタッチ、マウス、キーボードで遊べるようにします。数字パッド、メモ、元に戻す、ヒント、確かめる、時計があります。`<kazu-board>` は同じものをタグにしたものです。オプション、キー、イベント、エントリーの表は [Playing it in a page](docs/PLAYING.md#playing-it-in-a-page) にあります。

## Guides / ガイド

| Guide / ガイド | Covers / 内容 |
| --- | --- |
| [Using Kazu / 使い方の詳細](docs/USING.md) | Server, tag, Angular and more examples<br>サーバー、タグ、Angular、そのほかの例 |
| [Making puzzles / 問題を作る](docs/MAKING.md) | The puzzles, seeds, checking and hints<br>パズルの種類、シード、確認、ヒント |
| [Reference / リファレンス](docs/REFERENCE.md) | API, theming and limits<br>API、テーマ、上限 |
| [Access and languages / 対応状況](docs/ACCESS.md) | Accessibility, browsers and languages<br>アクセシビリティ、ブラウザー、言語 |
| [The project / プロジェクト](docs/PROJECT.md) | Roadmap, the name and development<br>今後の予定、名前、開発 |
| [Plain HTML and CDNs / HTML と CDN](docs/guides/html-and-cdn.md) ([日本語](docs/guides/ja/html-and-cdn.md)) | One script tag from jsDelivr or unpkg<br>jsDelivr か unpkg の script タグ1つで使います |
| [Vite and webpack / Vite と webpack](docs/guides/bundlers.md) ([日本語](docs/guides/ja/bundlers.md)) | Install it and show a puzzle in a bundled project<br>インストールして、バンドラーを使うプロジェクトでパズルを表示します |
| [Embed in an iframe / iframe で埋め込む](docs/guides/embed-in-an-iframe.md) ([日本語](docs/guides/ja/embed-in-an-iframe.md)) | A puzzle, with no code of your own<br>コードを書かずに、パズルを置きます |
| [React, Vue, Svelte and Angular / React、Vue、Svelte、Angular](docs/guides/frameworks.md) ([日本語](docs/guides/ja/frameworks.md)) | The element in each framework<br>各フレームワークで要素を使います |
| [TypeScript and Node / TypeScript と Node](docs/guides/typescript-and-node.md) ([日本語](docs/guides/ja/typescript-and-node.md)) | The types, and the rules on a server<br>型定義と、サーバーでのルールの使い方 |
| [The other puzzles](docs/PUZZLES.md) | Shikaku, Hitori, Loop and the rest<br>四角に切れ、ひとりにしてくれ、スリザーリンクなど |
| [Playing](docs/PLAYING.md) · [Drawing](docs/DRAWING.md) · [Embedding](docs/embeds.md) | The player, the SVG and embeds<br>プレイヤー、SVG、埋め込み |
| [Levels](docs/LEVELS.md) · [Architecture](docs/ARCHITECTURE.md) | Level tables and the source tree<br>難しさの表とソースの構成 |
| [Getting started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | The first guide of the documentation site<br>ドキュメントサイトの最初のガイド |

## API

<!-- moved: docs/REFERENCE.md -->

The [API reference](https://johnmorrisdotca.github.io/kazu/api.html) lists every export. The entry points and the calls to learn first are in [the reference page](docs/REFERENCE.md#api).

[API リファレンス](https://johnmorrisdotca.github.io/kazu/api.html)にはすべてのエクスポートがあります。エントリーポイントと最初に覚える関数は[リファレンス](docs/REFERENCE.md#api)にあります。

## Theming / テーマ

<!-- moved: docs/REFERENCE.md -->

Every colour is a custom property, and the paper follows the device's light or dark setting: [every property](docs/REFERENCE.md#theming--テーマ).

色はすべてカスタムプロパティで、紙の色は端末のライトとダークの設定に従います。[プロパティの一覧](docs/REFERENCE.md#theming--テーマ)をご覧ください。

## Limits / 上限

<!-- moved: docs/REFERENCE.md -->

Sizes, seeds, code lengths and solver limits are held by tests: [the limits](docs/REFERENCE.md#limits--上限).

大きさ、シード、コードの長さ、ソルバーの上限はテストで守っています。[上限の一覧](docs/REFERENCE.md#limits--上限)をご覧ください。

## Accessibility / アクセシビリティ

<!-- moved: docs/ACCESS.md -->

Labelled boards, spoken results and full keyboard play on the number puzzles: [accessibility](docs/ACCESS.md#accessibility--アクセシビリティ).

盤の名前、結果の読み上げ、数字パズルのキーボード操作については[アクセシビリティ](docs/ACCESS.md#accessibility--アクセシビリティ)をご覧ください。

## Browser support / 対応ブラウザー

<!-- moved: docs/ACCESS.md -->

Chrome and Edge 88, Safari 15, Firefox 89 or later, and Node 22 or later without a page: [details](docs/ACCESS.md#browser-support--対応ブラウザー).

Chrome と Edge 88、Safari 15、Firefox 89 以降で動きます。ページなしでは Node 22 以降です。[詳細](docs/ACCESS.md#browser-support--対応ブラウザー)をご覧ください。

## Languages / 言語

<!-- moved: docs/ACCESS.md -->

English, Japanese and French; Japanese and French are not yet reviewed by a native reader: [languages](docs/ACCESS.md#languages--言語).

英語、日本語、フランス語に対応しています。日本語とフランス語は、母語とする人の確認をまだ受けていません。[言語](docs/ACCESS.md#languages--言語)をご覧ください。

## Roadmap / 今後の予定

<!-- moved: docs/PROJECT.md -->

A daily puzzle and a command line are not here yet: [roadmap](docs/PROJECT.md#roadmap--今後の予定).

日替わりのパズルとコマンドラインは、まだありません。[今後の予定](docs/PROJECT.md#roadmap--今後の予定)をご覧ください。

## Architecture / 仕組み

<!-- moved: docs/ARCHITECTURE.md -->

The rules are plain functions over strings with no DOM; the drawing is a separate entry, so a server that only checks answers never loads it; and each puzzle has its own engine, drawing and player in its own entry. [Architecture](docs/ARCHITECTURE.md#architecture) lists every source file and what it does.

ルールは DOM を使わず文字列を扱う普通の関数です。描画は別のエントリーなので、答えを確かめるだけのサーバーは読み込みません。パズルごとに専用のエントリーにエンジン、描画、プレイヤーがあります。ソースファイルの一覧は [Architecture](docs/ARCHITECTURE.md#architecture) にあります。

<a name="the-name"></a>

## The name / 名前の由来

<!-- moved: docs/PROJECT.md -->

*Kazu* (数) is Japanese for "number": [more about the name](docs/PROJECT.md#the-name--名前の由来).

*Kazu*（かず）は、日本語で「数」のことです。[名前の由来](docs/PROJECT.md#the-name--名前の由来)をご覧ください。

## Where it comes from, and where it is used / 由来と利用例

Kazu was built for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games
played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began
with. The site's Numbers family of six puzzles was made there, one by one, each from its own solver and generator
and each checked on a server in O(cells); once they all stood alone it seemed worth sharing them.

Kazu は [Itsutsu](https://itsutsu.com) のために作りました。ボードゲーム、パズル、カードゲーム、さいころのゲームを自分のペースで遊べるサイトです。*Itsutsu*（五つ）は、サイトの始まりだった五目並べにちなみます。6種類の数字パズルはそこで1つずつ、専用のソルバーと生成器から作り、サーバーで O(cells) で確かめるようにしました。それぞれが独立して動くようになったので、公開することにしました。

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its Numbers puzzles: Sudoku, Jigsaw Sudoku, Diagonal Sudoku, Killer Sudoku, Futoshiki and Skyscrapers.
  [Itsutsu](https://itsutsu.com) の数字パズル（ナンプレ、変形ナンプレ、対角ナンプレ、サムナンプレ、不等式、摩天楼）で使っています。

Using Kazu in something? Open an *Add my project* issue and we will add you.

Kazu を使ったものがあれば、*Add my project* の issue を開いてください。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kazu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kazu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Kazu.** All the demos share one header and footer and link to each other.

**このパッケージは Kazu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

<!-- moved: docs/PROJECT.md -->

Run `pnpm check`. The tests and commands are in [Development](docs/PROJECT.md#development--開発).

`pnpm check` を実行してください。テストとコマンドは[開発](docs/PROJECT.md#development--開発)にあります。

## Contributing / コントリビューション

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the check or the solver run for long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。確認やソルバーを長時間動かす方法や、描画の外に出るマークアップを見つけた場合は、公開の issue ではなく[セキュリティ方針](./SECURITY.md)に従ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

MIT, © John Morris. The puzzles are made in code and the drawing is SVG; there is no sound and no data file but the record of what the site made.

ライセンスは MIT です（© John Morris）。パズルはコードで作り、描画は SVG です。音はなく、データファイルはサイトが過去に作った問題の記録だけです。
