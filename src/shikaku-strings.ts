import type { ShikakuLanguage } from "./shikaku-play.types.ts";
/** Native English, Japanese and French labels and announcements for Shikaku.
 *
 * @example
 * ```ts
 * import { SHIKAKU_STRINGS } from "@johnmorrisdotca/kazu/play";
 *
 * console.log(Object.keys(SHIKAKU_STRINGS.en));
 * ```
 */
export const SHIKAKU_STRINGS = {
  en: {
    title: "Shikaku",
    help: "Choose two opposite corners to draw a rectangle. Each rectangle must contain one number equal to its area. Cover the whole board. Arrow keys move; Enter chooses a corner; Delete removes a rectangle; Escape cancels.",
    undo: "Undo",
    hint: "Hint",
    check: "Check",
    restart: "Restart",
    cancel: "Cancel",
    expand: "Just the board",
    close: "Close",
    ready: "Choose the first corner.",
    corner: "Choose the opposite corner.",
    won: "Every rectangle fits. Solved!",
    helped: "Every rectangle fits. Solved with help.",
    hintWhy: "This rectangle occurs in the only remaining complete partition.",
    noHint: "No proved hint: undo a conflicting rectangle or continue drawing.",
    checked: "All drawn rectangles follow the rules. Keep filling the board.",
    wrong: "Some rectangles need changing: each must hold one number equal to its area.",
    remove: "Remove selected rectangle",
    row: "Row",
    column: "column",
    clue: "area",
    blank: "no clue",
    covered: "in a rectangle",
  },
  ja: {
    title: "四角に切れ",
    help: "向かい合う二つの角を選んで長方形を描きます。各長方形に数字を一つ入れ、その数字と面積を同じにします。盤全体を埋めましょう。矢印キーで移動、Enterで角を選び、Deleteで長方形を消し、Escapeで取り消します。",
    undo: "戻す",
    hint: "ヒント",
    check: "確かめる",
    restart: "やり直す",
    cancel: "取り消す",
    expand: "盤だけ",
    close: "閉じる",
    ready: "最初の角を選びます。",
    corner: "向かいの角を選びます。",
    won: "全部の長方形が合いました。完成！",
    helped: "ヒントを使って完成！",
    hintWhy: "残った唯一の答えに、この長方形があります。",
    noHint: "確かなヒントがありません。合わない長方形を戻すか、続けて描きましょう。",
    checked: "描いた長方形はルールに合っています。残りも埋めましょう。",
    wrong: "直す長方形があります。数字を一つ含み、その数字と面積を同じにします。",
    remove: "選んだ長方形を消す",
    row: "行",
    column: "列",
    clue: "面積",
    blank: "数字なし",
    covered: "長方形の中",
  },
  fr: {
    title: "Shikaku",
    help: "Choisissez deux coins opposés pour tracer un rectangle. Chaque rectangle doit contenir un seul nombre égal à son aire. Couvrez toute la grille. Les flèches déplacent la sélection, Entrée choisit un coin, Suppr retire un rectangle et Échap annule.",
    undo: "Annuler",
    hint: "Indice",
    check: "Vérifier",
    restart: "Recommencer",
    cancel: "Abandonner",
    expand: "Grille seulement",
    close: "Fermer",
    ready: "Choisissez le premier coin.",
    corner: "Choisissez le coin opposé.",
    won: "Chaque rectangle convient. Résolu!",
    helped: "Chaque rectangle convient. Résolu avec de l'aide.",
    hintWhy: "Ce rectangle fait partie de l'unique découpage complet restant.",
    noHint: "Aucun indice démontré\u00a0: annulez un rectangle en conflit ou continuez à tracer.",
    checked: "Tous les rectangles tracés respectent les règles. Continuez à remplir la grille.",
    wrong: "Certains rectangles doivent être modifiés\u00a0: chacun doit contenir un seul nombre égal à son aire.",
    remove: "Retirer le rectangle sélectionné",
    row: "Ligne",
    column: "colonne",
    clue: "aire",
    blank: "aucun indice",
    covered: "dans un rectangle",
  },
} as const;
export function shikakuWords(language: ShikakuLanguage = "en") {
  return SHIKAKU_STRINGS[language];
}
