/** Native English, Japanese and French labels and announcements for Yajilin.
 *
 * @example
 * ```ts
 * import { YAJILIN_STRINGS } from "@johnmorrisdotca/kazu/yajilin/play";
 *
 * console.log(Object.keys(YAJILIN_STRINGS.en));
 * ```
 */
export const YAJILIN_STRINGS = {
  en: {
    title: "Yajilin",
    help: "Shade the number of cells each arrow points to. Shaded cells cannot touch. Every other empty cell is part of one loop.",
    line: "Line",
    shade: "Shade",
    undo: "Undo",
    hint: "Hint",
    check: "Check",
    restart: "Restart",
    won: "Solved!",
    helped: "Solved with help.",
    good: "Keep going; the loop is not complete yet.",
    bad: "Check the marked cells, arrows, and line.",
    cell: "cell",
  },
  ja: {
    title: "やじりん",
    help: "矢印の先にある黒マスの数を合わせます。黒マスは辺で隣り合えません。残りの空きマスを一つの輪にします。",
    line: "線",
    shade: "黒マス",
    undo: "戻す",
    hint: "ヒント",
    check: "確認",
    restart: "やり直す",
    won: "完成！",
    helped: "ヒントを使って完成。",
    good: "輪はまだ完成していません。続けましょう。",
    bad: "印のついたマス、矢印、線を確認してください。",
    cell: "マス",
  },
  fr: {
    title: "Yajilin",
    help: "Ombrez, dans la direction de chaque flèche, le nombre de cases qu'elle indique. Les cases ombrées ne peuvent pas se toucher. Toutes les autres cases vides font partie d'une seule boucle.",
    line: "Trait",
    shade: "Ombrer",
    undo: "Annuler",
    hint: "Indice",
    check: "Vérifier",
    restart: "Recommencer",
    won: "Résolu!",
    helped: "Résolu avec de l'aide.",
    good: "Continuez, la boucle n'est pas encore terminée.",
    bad: "Vérifiez les cases marquées, les flèches et le tracé.",
    cell: "case",
  },
} as const;
