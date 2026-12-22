# The project / プロジェクト

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Who it is for / こんな方に

- **Puzzle sites and apps** that want these number puzzles with the rules already right: puzzles everybody
  plays alike from a seed, a check a server can trust in O(cells), a hint that is a reason and not just
  an answer, and runs kept as short strings.
  ルールが整った数字パズルを使いたい**パズルのサイトやアプリ**向けです。同じシードなら誰にでも同じ問題になり、サーバーは O(cells) で答えを確かめられます。ヒントは答えだけでなく理由を示し、途中の状態は短い文字列で保存できます。
- **Anyone making number puzzles of their own**, who wants a solver that counts answers, generators whose
  every puzzle has exactly one, and the layout of groups (rows, columns, boxes, regions, diagonals, cages)
  one solver reads for four of the six.
  **自分の数字パズルを作る方**向けです。解の数を数えるソルバー、どの問題も解が1つになる生成器、6種類のうち4種類で同じソルバーが読むグループの配置（行、列、ブロック、領域、対角線、囲み）があります。
- **Pages that just want the grid**: it draws itself as SVG text, and plays itself in an element or one
  function call, with a number pad, pencil marks, Undo, Hint, Check and a clock, and its words in English,
  Japanese and French.
  **パズルの盤だけを置きたいページ**向けです。SVG の文字列として描け、要素か関数1回で遊べます。数字パッド、メモ、元に戻す、ヒント、確かめる、時計があり、文言は英語、日本語、フランス語に対応します。

## Roadmap / 今後の予定

Not here yet, and each welcome as an [issue](https://github.com/johnmorrisdotca/kazu/issues):

次のものはまだありません。どれも [issue](https://github.com/johnmorrisdotca/kazu/issues) での提案を歓迎します。

- A daily puzzle: a puzzle of the day for each kind and level, from the date, the way [Tane](https://github.com/johnmorrisdotca/tane) makes daily seeds.
  日替わりのパズル。[Tane](https://github.com/johnmorrisdotca/tane) の日ごとのシードのように、日付から種類と難しさごとに作ります。
- A command line: make a puzzle, solve a code, check an answer, and print the grid as text.
  コマンドライン。問題を作り、コードを解き、答えを確かめ、盤を文字で表示します。

Left out on purpose: a puzzle with more than one answer, and any account, ranking or storage. A page keeps its own runs: `onChange` hands them over.

解が複数ある問題と、アカウント、順位、保存の機能は、意図して入れていません。途中経過はページ側で保存します。`onChange` で受け取れます。

## The name / 名前の由来

*Kazu* (数) is Japanese for "number": the everyday word for a number or an amount, read かず, as in 数を数える
(*kazu o kazoeru*), to count numbers; its other reading, すう (*sū*), is the one used in mathematics, and 数える
(*kazoeru*), to count, is the verb that goes with it. It is said in two beats, *ka-zu*. In every puzzle here a
number is what you write in each cell. ([Wiktionary: 数](https://en.wiktionary.org/wiki/数), which gives かず as
"number; amount" and かぞえる as "to count".)

*Kazu*（数）は「かず」と読み、数や量を表す日常の言葉です。「数を数える」のように使います。もう一つの読み「すう」は数学で使い、対になる動詞は「数える」です。*ka-zu* の2拍で発音します。このパッケージのパズルでは、各マスに書くのが数です。（[Wiktionary: 数](https://en.wiktionary.org/wiki/数) では、かずは "number; amount"、かぞえるは "to count" です。）

## Development / 開発

Biome checks the code and Vitest runs the unit tests with a V8 coverage floor. Playwright exercises the demo in Chromium and WebKit, compares desktop screenshots and runs axe in both themes. Use an official Node 22 or 24 build to reproduce CI's gzip bundle measurements.

Biome がコードを検査し、Vitest が V8 のカバレッジ下限を適用して単体テストを実行します。Playwright は Chromium と WebKit でデモを動かし、デスクトップのスクリーンショットを比べ、両方のテーマで axe を実行します。CI の gzip の測定を再現するには、公式の Node 22 か 24 を使ってください。

```sh
pnpm install
pnpm check                # Biome, strict TypeScript, coverage, build, packed-package and source size checks
pnpm test:coverage        # run Vitest and write the coverage report to coverage/
pnpm test:package        # pack it, install it, and use it as published
KAZU_TEST_PORT=8676 pnpm test:demo --update-snapshots=none
pnpm test:readme         # run every example in this README against the built package
pnpm site                # build the demo into site/, as the Pages workflow publishes it
pnpm screenshots:readme  # take the README's pictures from the built demo, in light and dark
```

Install local browsers with `pnpm exec playwright install chromium webkit`. The tests serve the built files through Playwright routes. Use the Linux ARM64 image from the CI workflow to regenerate the screenshot baselines.

ブラウザーは `pnpm exec playwright install chromium webkit` で入れます。テストはビルドしたファイルを Playwright のルートで配信します。スクリーンショットの基準画像は、CI のワークフローにある Linux ARM64 のイメージで作り直します。
