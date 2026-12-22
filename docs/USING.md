# Using Kazu / Kazu の使い方

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Recipes / 使い方の例

### The API alone, on a server / サーバーで API だけを使う

```ts no-check
import { checkKazu, generateKazu } from "@johnmorrisdotca/kazu";

const { givens } = generateKazu("number-place", 9, "medium", 42);   // send `givens` to the browser; keep `42` and the answer
checkKazu("number-place", 9, givens, answerFromThePlayer);          // { ok: true } or { ok: false, reason, code, values }, in O(cells)
```

Importing the main entry on a server is safe: it touches no page.

メインのエントリーはページに触れないので、サーバーで読み込んでも安全です。

### One tag, no bundler / バンドラーなしでタグを使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kazu@2/dist/element-define.js"></script>
<kazu-board kind="number-place" size="9" level="medium" seed="42"></kazu-board>
<script>
  document.querySelector("kazu-board").addEventListener("kazu-solve", (event) => console.log(event.detail.elapsedMs));
</script>
```

### Angular and server rendering / Angular とサーバーレンダリング

```ts no-check
// Angular: a standalone component with CUSTOM_ELEMENTS_SCHEMA
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/kazu/element/define";

@Component({
  selector: "app-puzzle",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kazu-board kind="number-place" size="9" level="medium" seed="42" (kazu-solve)="solved($event)"></kazu-board>`,
})
export class Puzzle {
  solved(event: Event) { console.log((event as CustomEvent).detail.elapsedMs); }
}
```

In Next.js or any server-rendering framework, import the define entry from a client component, so the tag is defined in the browser. Or skip the tag and call `mountKazu(element, options)` from `@johnmorrisdotca/kazu/play` in an effect: the handle it returns has `destroy()`.

Next.js などのサーバーで描画するフレームワークでは、クライアントコンポーネントで define エントリーをインポートし、ブラウザーでタグを定義します。タグを使わず、エフェクトの中で `@johnmorrisdotca/kazu/play` の `mountKazu(element, options)` を呼ぶこともできます。返されるハンドルには `destroy()` があります。

These recipes are written to the tag's documented attributes and events; they are not built from the packed tarball by this repository's tests, which play the tag in a bare page in Chromium and WebKit.

これらの例は、ドキュメントに書かれたタグの属性とイベントに沿って書いたものです。このリポジトリーには、配布パッケージを使ってこれらの例をビルドするテストはありません。テストでは Chromium と WebKit の素のページでタグを動かします。

### What a developer gets / 開発者向けの特長

- **Typed results**, with a doc comment on every export. Every function is pure and returns new values.
  **結果には型があります。** すべてのエクスポートに説明コメントがあります。どの関数も純粋で、新しい値を返します。
- **No dependencies.** ES modules, an entry per concern, and `sideEffects` set so that only the define entry has an effect.
  **依存関係はありません。** ES モジュールで、用途ごとのエントリーがあり、`sideEffects` により副作用があるのは define エントリーだけです。
- **Where it runs.** See [Browser support](ACCESS.md#browser-support--対応ブラウザー).
  **動作する環境。** [対応ブラウザー](ACCESS.md#browser-support--対応ブラウザー)をご覧ください。

## More examples / そのほかの例

### What the levels mean / 難しさの意味

A level is what the solver needed, not how many numbers are printed. Easy yields to singles alone, medium needs one guess, hard whatever it takes, and `kazuGuessDepth` says how many.

難しさは、印刷された数字の数ではなく、ソルバーに何が必要だったかで決まります。やさしい問題は1つに決まるマスを追うだけで解け、ふつうは仮定が1回必要で、難しい問題は必要なだけ何回でも仮定します。回数は `kazuGuessDepth` で分かります。

```ts
import { generateKazu, kazuGuessDepth } from "@johnmorrisdotca/kazu";

for (const level of ["easy", "medium", "hard"] as const) {
  const { givens } = generateKazu("towers", 6, level, 1234);
  console.log(level.padEnd(6), "guesses a person needs:", kazuGuessDepth("towers", 6, givens));
}
```

```text
easy   guesses a person needs: 0
medium guesses a person needs: 1
hard   guesses a person needs: 7
```

### Draw a puzzle as SVG text, on a server / サーバーで SVG を描く

`drawKazu` returns a string: put it in a page, a file or an email, with nothing to load. Its names and rules come in all three languages from the same entry.

`drawKazu` は文字列を返します。ページ、ファイル、メールにそのまま入れられます。名前とルールは同じエントリーから3つの言語で得られます。

```ts
import { KAZU_NAMES, drawKazu } from "@johnmorrisdotca/kazu/draw";
import { generateKazu } from "@johnmorrisdotca/kazu";

const { givens } = generateKazu("towers", 5, "medium", 7);
const svg = drawKazu("towers", 5, givens, { language: "ja", style: true })!;
console.log(svg.startsWith("<svg"), svg.includes("kz-clue"));
console.log(KAZU_NAMES.towers.en, "/", KAZU_NAMES.towers.ja, "/", KAZU_NAMES.towers.alsoKnownAs.join(", "));
console.log(KAZU_NAMES.towers.rules.en[0]);
```

```text
true true
Skyscrapers / 摩天楼 / Towers, Building Heights
Fill every cell with a tower from 1 up to the side of the square, so that each row and each column holds every height exactly once.
```

### The other puzzles have engines of their own / ほかのパズルのエンジン

Hitori, Loop, Akari, Shikaku, Masyu and the rest each have an entry for the rules (`/hitori`), one for the player (`/hitori/play`) and one for the drawing (`/hitori/draw`). The rules are the same shape: make a puzzle from a seed, check an answer, solve, rate.

ひとりにしてくれ、スリザーリンク、美術館、四角に切れ、ましゅなどには、ルール（`/hitori`）、プレイヤー（`/hitori/play`）、描画（`/hitori/draw`）のエントリーがあります。ルールの形は同じで、シードから問題を作り、答えを確かめ、解き、難しさを評価します。

```ts
import { checkHitori, generateHitori, rateHitori, solveHitori } from "@johnmorrisdotca/kazu/hitori";
import { checkLoop, generateLoop } from "@johnmorrisdotca/kazu/loop";
import { checkAkari, generateAkari } from "@johnmorrisdotca/kazu/akari";

const hitori = generateHitori(6, 42, "medium");                   // size, seed, level
console.log("Hitori:", checkHitori(hitori, hitori.solution).ok, "| solutions found:", solveHitori(hitori).count, "| shaded:", rateHitori(hitori).shaded);
const loop = generateLoop(5, 5, 42, "easy");                      // width, height, seed, level
console.log("Loop:", checkLoop(loop, loop.solution).loops, "closed loop");
const akari = generateAkari(7, 7, 42, "medium");
console.log("Akari:", checkAkari(akari, akari.solution).illuminated, "squares lit by", akari.solution.length, "bulbs");
```

```text
Hitori: true | solutions found: 1 | shaded: 10
Loop: 1 closed loop
Akari: 35 squares lit by 12 bulbs
```

### Play it from a script / スクリプトから遊ぶ

`mountKazu` plays a puzzle in any element. Callbacks hand the run, the pencil marks and the clock to a page that keeps a game half done, and the answer to one that checks it.

`mountKazu` は任意の要素でパズルを動かします。コールバックを使うと、途中経過を保存するページには進み具合、メモ、経過時間を、答えを確かめるページには解答を渡せます。

```ts no-run
import { generateKazu } from "@johnmorrisdotca/kazu";
import { mountKazu } from "@johnmorrisdotca/kazu/play";

const puzzle = generateKazu("towers", 6, "hard", 1234);
const board = mountKazu(document.getElementById("here")!, {
  kind: "towers",
  size: 6,
  givens: puzzle.givens,
  solution: puzzle.solution,
  hints: "show",                                                  // point at the cell and say why; write nothing
  language: "ja",
  onChange: ({ run, notes, elapsedMs }) => localStorage.setItem("kazu", JSON.stringify({ run, notes, elapsedMs })),
  onSolve: ({ answer, elapsedMs, helped }) => fetch("/solved", { method: "POST", body: JSON.stringify({ answer, elapsedMs, helped }) }),
});
board?.undo();
board?.hint();
```

### A look of your own / 見た目を変える

Every colour is a custom property on `.kazu`, so a page sets only what it wants different; the paper follows the page's light or dark.

色はすべて `.kazu` のカスタムプロパティなので、変えたいものだけを指定します。紙の色はページのライトとダークに従います。

```css
.kazu {
  --kz-paper: #fffaf0;
  --kz-entry: #7a1f12;
  --kz-select: #ffd9a8;
}
```
