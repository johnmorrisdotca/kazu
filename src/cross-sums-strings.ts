export type CrossSumsLanguage = "en" | "ja" | "fr";
/** Native English, Japanese and French labels and announcements for CrossSums.
 *
 * @example
 * ```ts
 * import { CROSS_SUMS_STRINGS } from "@johnmorrisdotca/kazu/cross-sums";
 *
 * console.log(Object.keys(CROSS_SUMS_STRINGS.en));
 * ```
 */
export const CROSS_SUMS_STRINGS = {
  en: {
    title: "Cross Sums",
    help: "Fill each white cell with 1–9. Digits in each across or down run add to its clue and cannot repeat. Arrows move; type a digit or use the number pad; P toggles pencil marks.",
    undo: "Undo",
    hint: "Hint",
    check: "Check",
    restart: "Restart",
    ready: "Choose a white cell.",
    won: "Every run is correct. Solved!",
    helped: "Solved with help.",
    checked: "No run errors so far. Keep filling.",
    wrong: "Some runs have a repeated digit or impossible total.",
    across: "Across",
    down: "Down",
    pencil: "Pencil marks",
    row: "Row",
    column: "column",
    blank: "blank",
    clear: "Clear",
  },
  ja: {
    title: "カックロ",
    help: "白マスに1〜9を入れます。横または縦の連続した数字はヒントの合計になり、同じ数字は使えません。矢印または数字パッドで入力、Pでメモを切り替えます。",
    undo: "戻す",
    hint: "ヒント",
    check: "確認",
    restart: "やり直す",
    ready: "白マスを選んでください。",
    won: "すべての合計が合いました。完成！",
    helped: "ヒントを使って完成！",
    checked: "ここまでの合計に誤りはありません。続けてください。",
    wrong: "同じ数字または合計の誤りがあります。",
    across: "横",
    down: "縦",
    pencil: "メモ",
    row: "行",
    column: "列",
    blank: "空白",
    clear: "消す",
  },
  fr: {
    title: "Cross Sums",
    help: "Remplissez chaque case blanche avec un chiffre de 1 à 9. Les chiffres de chaque suite horizontale ou verticale s'additionnent pour donner son indice et ne peuvent pas se répéter. Les flèches déplacent la sélection. Tapez un chiffre ou utilisez le pavé numérique, et P active ou désactive les notes.",
    undo: "Annuler",
    hint: "Indice",
    check: "Vérifier",
    restart: "Recommencer",
    ready: "Choisissez une case blanche.",
    won: "Toutes les suites sont justes. Résolu!",
    helped: "Résolu avec de l'aide.",
    checked: "Aucune erreur de suite jusqu'ici. Continuez à remplir.",
    wrong: "Certaines suites ont un chiffre répété ou un total impossible.",
    across: "Horizontal",
    down: "Vertical",
    pencil: "Notes",
    row: "Ligne",
    column: "colonne",
    blank: "vide",
    clear: "Effacer",
  },
} as const;
export function crossSumsWords(language: CrossSumsLanguage = "en") {
  return CROSS_SUMS_STRINGS[language];
}
