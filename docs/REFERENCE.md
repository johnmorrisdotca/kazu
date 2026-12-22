# Kazu reference / Kazu リファレンス

Back to the [README](../README.md).

[README](../README.md) に戻る。

## API

The [documentation](https://johnmorrisdotca.github.io/kazu/docs/) provides paired guides, local search and checked examples.

[ドキュメント](https://johnmorrisdotca.github.io/kazu/docs/)には、英語と日本語のガイド、サイト内検索、動作確認済みの例があります。

The [API reference](https://johnmorrisdotca.github.io/kazu/api.html) lists every export of every entry point with its signature and its doc comment. It is made from the source by `pnpm site`, so it cannot fall behind the code.

[API リファレンス](https://johnmorrisdotca.github.io/kazu/api.html)には、すべてのエントリーポイントのエクスポートが型と説明コメント付きで載っています。`pnpm site` がソースから作るので、コードから遅れることはありません。

| Export / エクスポート | What it does / できること |
| --- | --- |
| `generateKazu(kind, size, level, seed)` | a puzzle: `{ kind, size, level, seed, givens, solution }`; throws a RangeError for what it does not make<br>問題を作ります。作れない指定は RangeError です |
| `generateNumberPlace`, `generateJigsaw`, `generateDiagonal`, `generateSumCages`, `generateMoreOrLess`, `generateTowers` | each puzzle's own generator<br>パズルごとの生成器です |
| `solveKazu`, `countKazuSolutions`, `kazuGuessDepth` | the one answer, how many answers (up to a limit and a budget; null when it cannot say), and how many guesses a person needs<br>解、解の数（上限と計算量の範囲内。分からないときは null）、人に必要な仮定の回数です |
| `checkKazu(kind, size, givens, answer)`, `isKazuGivens` | whether a finished grid is right, in O(cells), and whether givens are a well-formed puzzle<br>埋めた盤が正しいかを O(cells) で調べ、問題の形式が正しいかも調べます |
| `hintKazu(kind, size, givens, entries)` | the next cell a person could fill in, and why<br>次に埋められるマスと理由です |
| `conflictsOf(givens, values)` | the cells that break a rule right now, from the rules alone<br>ルールだけをもとに、今ルールに反しているマスを調べます |
| `readGivens(kind, size, code)` | what a puzzle was printed with: cells, regions, cages, marks or clues; null for a code that is not a puzzle<br>印刷されたマス、領域、囲み、記号、ヒントを読みます。問題でないコードは null です |
| `encodeCells`, `decodeCells`, `symbolOf`, `valueOfSymbol`, `stepEntry`, `kazuHash` | a grid as a string, one character a cell<br>盤を1マス1文字の文字列にします |
| `encodeJigsaw`, `encodeKiller`, `encodeMoreOrLess`, `encodeTowers` and their `decode…` | each kind's givens code<br>種類ごとの問題コードです |
| `encodeRun`, `decodeRun`, `encodeNotes`, `decodeNotes`, `encodeSteps`, `decodeSteps` | a puzzle half done, its pencil marks and its steps<br>途中経過、メモ、手順です |
| `newKazuGame`, `enterNumber`, `toggleNote`, `clearCell`, `undoKazu`, `restartKazu`, `isSolved`, `kazuProgress`, `answerOf`, `valuesOf`, `numberCounts`, `gameConflicts` | a game in play as pure functions; each returns a new game<br>プレイ中の状態を扱う純粋関数で、新しい状態を返します |
| `boxedLayout`, `regionsAreSound`, `cageOutline`, `lineFrom`, `towersSeen`, `cluesOf` | the groups a puzzle is made of, a cage's outline, and what a clue sees<br>問題を構成するグループ、囲みの輪郭、ヒントから見えるものです |
| `seededRandom(seed)`, `freshKazuSeed`, `isKazuSeed` | the mulberry32 stream every puzzle is made from, and seeds<br>すべての問題のもとになる mulberry32 の乱数列とシードです |
| `KAZU_KINDS`, `KAZU_LEVELS`, `KAZU_SPECS`, `KAZU_KIND_OF_SITE_KIND` | the six keys, the three levels, what each offers, and the names itsutsu.com's code used<br>6つのキー、3段階、それぞれの内容、itsutsu.com のコードで使っていた名前です |
| `KAZU_NAMES`, `KAZU_SIZE_NAMES`, `KAZU_STRINGS`, `kazuSay` | names, rules and words in all three languages<br>3つの言語の名前、ルール、文言です |

Every function is pure: it returns new values and never changes what it was given.

どの関数も純粋です。新しい値を返し、渡された値は変えません。

### Entry points / エントリーポイント

| Import / インポート | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/kazu` | The generator, the solver, the check, the hint, the codes, and the game in play as pure functions, for the six number puzzles<br>6種類の数字パズルの生成器、ソルバー、確認、ヒント、コード、プレイを進める純粋関数です |
| `@johnmorrisdotca/kazu/draw` | `drawKazu` and the rest of the drawing as SVG text, the words and the names<br>`drawKazu` などの SVG 描画、文言、名前です |
| `@johnmorrisdotca/kazu/play` | `mountKazu`: a puzzle played in any element<br>任意の要素でパズルを遊ぶ `mountKazu` です |
| `@johnmorrisdotca/kazu/element` | The `KazuBoard` class behind `<kazu-board>`<br>`<kazu-board>` の `KazuBoard` クラスです |
| `@johnmorrisdotca/kazu/element/define` | Defines `<kazu-board>` by being imported<br>インポートすると `<kazu-board>` を定義します |
| `@johnmorrisdotca/kazu/<puzzle>`, `/<puzzle>/play`, `/<puzzle>/draw` | The rules, the player and the drawing of each puzzle with an engine of its own: `shikaku`, `hitori`, `nurikabe`, `akari`, `juosan`, `loop`, `masyu`, `yajilin`, `ripple`, `cross-sums`, `regions` and `heyawake`<br>専用エンジンを持つパズルごとのルール、プレイヤー、描画です |

### The calls to learn first / 最初に覚える関数

| Call / 呼び出し | What it does / できること |
| --- | --- |
| `generateKazu(kind, size, level, seed)` | A puzzle with exactly one answer, the same everywhere<br>解が1つの問題を作ります。どこでも同じ結果です |
| `checkKazu(kind, size, givens, answer)` | `{ ok: true }` or `{ ok: false, reason, code, values }`, in O(cells)<br>O(cells) で `{ ok: true }` か `{ ok: false, reason, code, values }` を返します |
| `hintKazu(kind, size, givens, entries)` | The next cell, its value and the rule that says so<br>次のマス、値、根拠のルールです |
| `drawKazu(kind, size, givens, options)` | The puzzle as SVG text<br>問題を SVG の文字列にします |
| `mountKazu(element, options)` | The puzzle, played<br>問題を遊べるようにします |
| `generate<Puzzle>`, `check<Puzzle>`, `solve<Puzzle>` | The same three for each of the other puzzles<br>ほかのパズルそれぞれの、同じ3種類の関数です |

[Find puzzles by mechanic](PUZZLES.md#find-puzzles-by-mechanic) with `findKazuPuzzles` and `TAGS`.

`findKazuPuzzles` と `TAGS` で[解き方からパズルを探せます](PUZZLES.md#find-puzzles-by-mechanic)。

## Theming / テーマ

Nothing here is branded. The drawing and the playable board are coloured by custom properties, and a page sets only the ones it wants different. The paper follows the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one.

特定のブランドの色はありません。描画と盤の色はカスタムプロパティなので、変えたいものだけを指定します。紙の色は端末のライトとダークの設定に従い、`<html>` の `data-theme="light"` か `"dark"` で固定できます。

**The drawing** (`drawKazu`), custom properties on `.kazu`:

**描画**（`drawKazu`）は `.kazu` のカスタムプロパティを使います。

| Property / プロパティ | What it colours / 色を付ける場所 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--kz-paper` | the grid's paper<br>盤の紙 | `#fbf8f1` | `#262a27` |
| `--kz-ink` | a mark's outline (Futoshiki's chevrons)<br>記号の輪郭（不等号） | `#1f2320` | `#ece8dc` |
| `--kz-given` | a printed number<br>印刷された数字 | `#1f2320` | `#ece8dc` |
| `--kz-entry` | a number the player wrote<br>プレイヤーが書いた数字 | `#1d5fa8` | `#8fc1ff` |
| `--kz-note` | a pencil mark<br>メモ | `#5b6b7d` | `#9fb0c2` |
| `--kz-grid` | the thin lines between cells<br>マスの間の細い線 | `#cfc6b2` | `#454a44` |
| `--kz-box` | the heavy lines round boxes and regions<br>ブロックや領域の太い線 | `#3a3d38` | `#c9c5b8` |
| `--kz-frame` | the frame, when `frame` is on<br>`frame` が有効なときの枠 | `#a98954` | `#6b5632` |
| `--kz-cage` | a Killer Sudoku cage and its sum<br>サムナンプレの囲みと合計 | `#6a5a8e` | `#b8a5e6` |
| `--kz-clue` | a Skyscrapers clue<br>摩天楼のヒント | `#7a4b14` | `#e8c48f` |
| `--kz-diagonal` | the two diagonals of Diagonal Sudoku<br>対角ナンプレの対角線 | `#e9dfc6` | `#34382f` |
| `--kz-peer` | the chosen cell's row, column and group<br>選んだマスの行、列、グループ | `#efe8d8` | `#2f332f` |
| `--kz-same` | every cell holding the chosen number<br>選んだ数字が入るすべてのマス | `#dcd0f2` | `#433a5c` |
| `--kz-select` | the chosen cell<br>選んだマス | `#ffe08a` | `#6b5a1f` |
| `--kz-hint` | the cell a hint pointed at<br>ヒントが示したマス | `#b9e3c4` | `#25503a` |
| `--kz-conflict` | a cell that breaks a rule<br>ルールに反するマス | `#f4b8ad` | `#6e2f26` |
| `--kz-wrong` | a cell Check flagged<br>確認で印が付いたマス | `#f4b8ad` | `#6e2f26` |
| `--kz-bad` | the number in a cell that breaks a rule<br>ルールに反するマスの数字 | `#b5452c` | `#ff8a6b` |
| `--kz-good` | a solved puzzle's wash<br>解けた盤の色 | `#2f7a4f` | `#6fcf97` |
| `--kz-font` | the numbers' type<br>数字の書体 | the system's own<br>システムの書体 | the same<br>同じ |

**The playable board** (`mountKazu` and `<kazu-board>`) wears the drawing's properties, and six of its own on `.kazu-play`:

**遊べる盤**（`mountKazu` と `<kazu-board>`）は描画のプロパティに加え、`.kazu-play` の6つを使います。

| Property / プロパティ | What it colours / 色を付ける場所 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--kzp-ink` | text, the number pad's numbers, and a pressed button<br>文字、数字パッドの数字、押されたボタン | `#1f2320` | `#ece8dc` |
| `--kzp-muted` | the progress count, the erase key and the words under the board<br>進み具合、消去キー、盤の下の文 | `#646860` | `#a09d93` |
| `--kzp-rule` | borders<br>枠線 | `#ddd6c6` | `#3a3d38` |
| `--kzp-surface` | the number pad and the buttons<br>数字パッドとボタン | `#fbf8f1` | `#1d201e` |
| `--kzp-accent` | the focus ring, and a warning in the words under the board<br>フォーカスの枠と盤の下の警告 | `#b5452c` | `#ff8a6b` |
| `--kzp-good` | the words and the clock once the puzzle is solved<br>解けたあとの文と時計 | `#2f7a4f` | `#6fcf97` |

```css
kazu-board, .kazu, .kazu-play { --kz-select: #ffd23f; --kz-entry: #0b5cad; --kzp-accent: #8a1c1c; }
```

The demo's own page is the worked example: its green felt and its cloth patches are the family's stylesheet, [`demo/family.css`](../demo/family.css), which is the same file byte for byte in every sibling's demo, and a test holds it to its hash. The parts of the drawing carry classes (`kz-given`, `kz-entry`, `kz-note`, `kz-cage-sum`, `kz-clue`, `kz-mark`, `kz-conflict`, `kz-hit`) for anything a property cannot reach.

デモのページが実例です。緑のフェルトと布の柄は関連パッケージ共通のスタイルシート [`demo/family.css`](../demo/family.css) で、どのデモでも1バイトも違わず、テストがハッシュで確かめます。描画の部品には、プロパティで変えられない部分のためのクラス（`kz-given`、`kz-entry`、`kz-note`、`kz-cage-sum`、`kz-clue`、`kz-mark`、`kz-conflict`、`kz-hit`）があります。

## Limits / 上限

All of these are held by tests, and the ones with a name are exported.

すべてテストで守っていて、名前があるものはエクスポートしています。

| Limit / 項目 | Value / 値 | Where / 場所 |
| --- | --- | --- |
| Puzzles<br>パズル | the six keys of `KAZU_KINDS`<br>`KAZU_KINDS` の6つのキー | the table under [The puzzles](MAKING.md#the-puzzles--パズルの種類)<br>[パズルの種類](MAKING.md#the-puzzles--パズルの種類)の表 |
| Levels<br>難しさ | `easy`, `medium`, `hard` | `KAZU_LEVELS` |
| Sizes<br>大きさ | each puzzle's own, 4×4 to 25×25<br>パズルごとに 4×4 から 25×25 | `KAZU_SPECS[kind].sizes` |
| A seed<br>シード | a whole number from 1 to 2,147,483,647<br>1から2,147,483,647の整数 | `KAZU_SEED_MOST`, `isKazuSeed` |
| Symbols in a grid<br>盤の記号 | `1` to `9`, then `A` to `G` for the 16×16 and on to `P` for the 25×25<br>`1` から `9`、16×16 は `G` まで、25×25 は `P` まで | `symbolOf`, `valueOfSymbol` |
| The longest givens code<br>最長の問題コード | Sudoku 625 characters, Jigsaw 162, Diagonal 81, Killer Sudoku 286, Futoshiki 133, Skyscrapers 77<br>ナンプレ625、変形ナンプレ162、対角ナンプレ81、サムナンプレ286、不等式133、摩天楼77文字です。これより長い入力は拒否できます | `KAZU_SPECS[kind].mostCells`, for a route that must refuse anything larger |
| Answers counted<br>数える解の数 | two, so that "many" costs no more than "two"<br>2つまでなので、「多数」でも「2つ」と同じ手間です | the `limit` argument of `countKazuSolutions`<br>`countKazuSolutions` の引数 `limit` |
| The solver's work<br>ソルバーの計算量 | 2,000,000 steps, then it says it cannot say (`null`)<br>200万ステップで打ち切り、分からない（`null`）とします | the `budget` argument of `solveKazu`<br>`solveKazu` の引数 `budget` |
| A step log<br>手順の記録 | the newest 400 steps<br>新しい400手まで | `KAZU_STEPS_KEPT` |

A generator never runs on a server unless you ask it to. The check never searches: it is linear in the size of the grid.

生成器は、呼び出さない限りサーバーで動きません。確認は探索をせず、盤の大きさに比例する手間です。
