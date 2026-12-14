import type { AkariLanguage } from "./akari-play.types.ts";

/** Native English, Japanese and French labels and announcements for Akari.
 *
 * @example
 * ```ts
 * import { AKARI_STRINGS } from "@johnmorrisdotca/kazu/akari";
 *
 * console.log(Object.keys(AKARI_STRINGS.en));
 * ```
 */
export const AKARI_STRINGS = {
  en: {
    title: "Akari",
    help: "Place bulbs on white squares. Each bulb lights along its row and column until a black square or the edge. Light every white square; bulbs cannot see one another. Numbered black squares touch exactly that many bulbs. Click, tap or press Enter or Space to toggle a bulb; arrows move; Delete removes it.",
    undo: "Undo",
    hint: "Hint",
    check: "Check",
    restart: "Restart",
    expand: "Just the board",
    close: "Close",
    won: "Every square is lit. Solved!",
    helped: "Solved with help.",
    checked: "No rule conflicts so far. Keep lighting the board.",
    wrong: "Check the dark squares, bulb lines and numbered squares.",
    hintWhy: "A bulb from the only proved solution was placed.",
    noHint: "No proved hint is available.",
    row: "Row",
    column: "column",
    white: "white square",
    bulb: "bulb",
    lit: "lit",
    dark: "dark",
    black: "black square",
    clue: "number",
  },
  ja: {
    title: "美術館",
    help: "白マスに電球を置きます。電球は黒マスか盤の端まで、縦横に光ります。白マスすべてを照らし、電球同士が見えないようにします。数字のある黒マスには、その数だけ電球を隣接させます。タップ、クリック、Enter、Spaceで電球を切り替えます。矢印キーで移動し、Deleteで消します。",
    undo: "戻す",
    hint: "ヒント",
    check: "確かめる",
    restart: "やり直す",
    expand: "盤だけ",
    close: "閉じる",
    won: "全部照らしました。完成！",
    helped: "ヒントを使って完成！",
    checked: "ここまでルールに合っています。残りも照らしましょう。",
    wrong: "暗いマス、電球の見通し、数字のマスを確かめましょう。",
    hintWhy: "唯一の解答で必要な電球を置きました。",
    noHint: "確かなヒントがありません。",
    row: "行",
    column: "列",
    white: "白マス",
    bulb: "電球",
    lit: "照明あり",
    dark: "暗い",
    black: "黒マス",
    clue: "数字",
  },
  fr: {
    title: "Akari",
    help: "Placez des ampoules sur les cases blanches. Chaque ampoule éclaire sa ligne et sa colonne jusqu'à une case noire ou jusqu'au bord. Éclairez toutes les cases blanches, sans que deux ampoules se voient. Une case noire numérotée touche exactement ce nombre d'ampoules. Cliquez, touchez ou appuyez sur Entrée ou Espace pour poser ou retirer une ampoule. Les flèches déplacent la sélection et Suppr retire l'ampoule.",
    undo: "Annuler",
    hint: "Indice",
    check: "Vérifier",
    restart: "Recommencer",
    expand: "Grille seulement",
    close: "Fermer",
    won: "Toutes les cases sont éclairées. Résolu!",
    helped: "Résolu avec de l'aide.",
    checked: "Aucun conflit avec les règles jusqu'ici. Continuez à éclairer la grille.",
    wrong: "Vérifiez les cases sombres, les lignes d'ampoules et les cases numérotées.",
    hintWhy: "Une ampoule de l'unique solution démontrée a été placée.",
    noHint: "Aucun indice démontré n'est disponible.",
    row: "Ligne",
    column: "colonne",
    white: "case blanche",
    bulb: "ampoule",
    lit: "éclairée",
    dark: "sombre",
    black: "case noire",
    clue: "nombre",
  },
} as const;

export function akariWords(language: AkariLanguage = "en") {
  return AKARI_STRINGS[language];
}
