# Making puzzles / 問題を作る

Back to the [README](../README.md).

[README](../README.md) に戻る。

## The puzzles / パズルの種類

A puzzle is a grid of `size × size` cells, a few printed numbers and whatever else the kind prints, and
exactly one answer. Every kind is named by a kebab-case key.

問題は `size × size` のマスの盤に、いくつかの数字などが印刷されたもので、解は1つです。種類はケバブケースのキーで指定します。

| Key / キー | Called / 名前 | In Japanese / 日本語名 | Sizes / 大きさ | What it prints / 印刷されるもの | What is new / 特徴 |
| --- | --- | --- | --- | --- | --- |
| `number-place` | Sudoku | ナンプレ | 4×4, 6×6, 9×9, 16×16, 25×25 | numbers<br>数字 | every row, column and box holds each number once; the 16×16 Giant uses 1 to 9 and then A to G, and the 25×25 Colossus goes on to P<br>行、列、ブロックに各数字が1回ずつ入ります。16×16 のジャイアントは1から9と A から G、25×25 のコロッサスは P まで使います |
| `jigsaw` | Jigsaw Sudoku | 変形ナンプレ | 5×5, 6×6, 7×7, 9×9 | numbers, and the regions<br>数字と領域 | the boxes are irregular regions, each joined and none a row or a column<br>ブロックはいびつな領域で、ひとつながりで、行や列そのものではありません |
| `diagonal` | Diagonal Sudoku | 対角ナンプレ | 6×6, 9×9 | numbers<br>数字 | the two long diagonals hold each number once too<br>2本の対角線にも各数字が1回ずつ入ります |
| `sum-cages` | Killer Sudoku | サムナンプレ | 6×6, 9×9 | cages and their sums<br>囲みと合計 | next to no numbers: dashed cages each add to a sum, and repeat nothing<br>数字はほとんどなく、点線の囲みごとに合計が決まり、重なりません |
| `more-or-less` | Futoshiki | 不等式 | 4×4, 5×5, 6×6, 7×7 | numbers, and more-than marks<br>数字と不等号 | rows and columns, and every mark between two cells must be true<br>行と列に加え、すべての不等号が正しくなるようにします |
| `towers` | Skyscrapers | 摩天楼 | 4×4, 5×5, 6×6, 7×7 | numbers, and clues round the edge<br>数字と外周のヒント | a clue is how many towers show from there; a taller one hides those behind it<br>ヒントはそこから見える塔の数で、高い塔は後ろを隠します |

Each is made at three levels, `easy`, `medium` and `hard`: what the solver needed, not how many numbers
are printed. Easy yields to singles alone (a cell with one number left, a number with one place left in a
group); medium needs one guess; hard whatever it takes. Sum Cages' levels are the size of its cages, and
fewer of them.

どれも `easy`、`medium`、`hard` の3段階です。難しさは、印刷された数字の数ではなく、ソルバーに何が必要だったかで決まります。やさしい問題は1つに決まる手（候補が1つのマスや、グループ内で入る場所が1つの数字）だけで解けます。ふつうは仮定が1回必要で、難しい問題は必要なだけ何回でも仮定します。サムナンプレの難しさは囲みの大きさで、難しいほど囲みは少なくなります。

*Sudoku* 数独 is Nikoli's mark in Japan, so its Japanese name here is ナンプレ (Number Place, the puzzle's
own original name and the word Japanese publishers use); the English names are the ones players search
for. `KAZU_NAMES` has each puzzle's names, its rules in all three languages, and where it comes from.

*Sudoku*（数独）は日本ではニコリの商標なので、ここでの日本語名はナンプレ（もとの名前 Number Place にちなみ、日本の出版社が使う言葉）です。英語名はプレイヤーが検索する名前です。`KAZU_NAMES` には各パズルの名前、3つの言語のルール、由来があります。

## Making, solving and checking / 作る、解く、確かめる

```ts
import { checkKazu, generateKazu, solveKazu, countKazuSolutions, kazuGuessDepth, readGivens } from "@johnmorrisdotca/kazu";

const { kind, size, level, seed, givens, solution } = generateKazu("towers", 6, "hard", 1234);
solveKazu("towers", 6, givens) === solution;        // the one answer, worked out from the givens alone
countKazuSolutions("towers", 6, givens);              // 1 (up to a limit, two by default); null for givens that are not a puzzle
kazuGuessDepth("towers", 6, givens);                  // how many guesses a person needs: 0 easy, 1 medium, more hard
readGivens("towers", 6, givens);                      // { cells, clues, … }: what the puzzle was printed with
```

The same kind, size, level and seed make the same puzzle in every browser and every Node, for ever
(`seededRandom` is mulberry32). That is the promise itsutsu.com's kept runs and solves are built on, and
it is held by a test: `src/site.fixture.json` is 3,600 puzzles the site made before the move, every kind at
every size and level from sixty seeds, and each is made again here, givens and solution, byte for byte.
Changing how any puzzle is made is a new major version, never a fix.

種類、大きさ、難しさ、シードが同じなら、どのブラウザーや Node でもずっと同じ問題になります（`seededRandom` は mulberry32 です）。itsutsu.com に保存された途中経過と解答はこの約束を前提にしていて、テストで守っています。`src/site.fixture.json` は移行前にサイトが作った3,600問（全種類、全サイズ、全段階を60個のシードで）で、問題と解が1バイトも違わないように再現します。問題の作り方を変えるときは、修正ではなく新しいメジャーバージョンになります。

`checkKazu(kind, size, givens, answer)` reads a finished grid in O(cells), with no search: right in every group,
every given where it was, every cage, mark and clue true. `{ ok: false, reason, code, values }` says the first thing
wrong (`"row 3 repeats a number"`, `"cage 4 does not add to 17"`, `"the top clue 3 sees 2"`), in the words the site
has always used. `code` and `values` say the same for a site that speaks another language: `{ code: "cage-sum-wrong",
values: { n: 4, sum: 17 } }` is `"cage 4 does not add to 17"`, and `KAZU_CHECK_REASONS` is the table of every code with
its English clause (`"cage {n} does not add to {sum}"`) and what its gaps are, for a site to say each in its own words. It restates the rules rather than reading the solver's mind, so a server can trust it.
A solver and a generator never run on a server unless you ask them to.

`checkKazu(kind, size, givens, answer)` は埋めた盤を探索なしの O(cells) で読みます。全グループが正しいか、印刷された数字がそのままか、囲み、不等号、ヒントが正しいかを確かめます。`{ ok: false, reason, code, values }` は最初の誤りを、サイトがこれまで使ってきた言葉で返します。`code` と `values` は別の言語のサイト向けに同じ内容を表し、`KAZU_CHECK_REASONS` はすべてのコードと英語の文、その空欄の一覧です。各サイトは自分の言葉で表示できます。ソルバーの内部に頼らずルールを読み直すので、サーバーで信頼できます。ソルバーと生成器は、呼び出さない限りサーバーで動きません。

A run is kept as short strings the site's own stored runs decode as they are: `encodeRun(entries)` and
`decodeRun(code, size)` (one character a cell, `.` for empty, A to P past nine), `encodeSteps` and
`decodeSteps` for a step log, `kazuHash(givens)` for a fingerprint of a puzzle, and `encodeNotes` and
`decodeNotes` for Kazu's own pencil marks.

途中経過は、サイトに保存済みの記録をそのまま読める短い文字列にします。`encodeRun(entries)` と `decodeRun(code, size)`（1マス1文字、空きは `.`、9より上は A から P）、手順の記録の `encodeSteps` と `decodeSteps`、問題の指紋の `kazuHash(givens)`、Kazu のメモの `encodeNotes` と `decodeNotes` があります。

### A hint / ヒント

```ts no-check
import { hintKazu } from "@johnmorrisdotca/kazu";

hintKazu("number-place", 9, givens, entries);
// for example { cell: 25, value: 7, why: "only-place", group: { type: "row", index: 2 }, replaces: false }
```

It reasons from what is right on the grid so far (a wrong entry is treated as empty, so it never builds on a
mistake), one step at a time, as a person does: a cell only one number fits (`only-number`, and `by` says
whether a cage's sum, a Futoshiki mark or a Skyscrapers clue did part of the ruling out), or a number with
only one place left in a row, column, box, region or diagonal (`only-place`). When nothing follows by a single
step, which a hard puzzle asks for, it says so (`answer`). `mountKazu` puts the reason into words.

そこまでの正しい入力をもとに（誤った入力は空きとして扱います）、人と同じように一手ずつ考えます。入る数字が1つだけのマス（`only-number`。囲みの合計、不等号、摩天楼のヒントが絞り込みに使われた場合は `by` で分かります）か、行、列、ブロック、領域、対角線で入る場所が1つだけの数字（`only-place`）です。難しい問題のように一手で決まらない場合は、そう示します（`answer`）。`mountKazu` は理由を言葉で表示します。
