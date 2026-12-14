import type { KazuKind } from "./kinds.ts";

/**
 * WHAT EACH PUZZLE IS CALLED, and what it is, in English, Japanese and French: the name a player searches for,
 * its Japanese name, a line saying how it is played, and a few lines of rules. Plain data, for a page
 * that lists the puzzles (a chooser, a rules page); `strings.ts` has the words a playable board says.
 *
 * The English names are the ones players search for: Sudoku, Killer Sudoku, Futoshiki, Skyscrapers.
 * 数独 is Nikoli's mark in Japan, so Sudoku's Japanese name here is ナンプレ (Number Place, the puzzle's
 * own original name, and the word Japanese publishers use); the others keep names of their own. The
 * keys the package uses are `number-place`, `sum-cages`, `more-or-less`, `towers`: what each one is, not
 * somebody's trademark.
 *
 * @example
 * ```ts
 * import type { KazuName } from "@johnmorrisdotca/kazu/draw";
 * import { KAZU_NAMES } from "@johnmorrisdotca/kazu/draw";
 *
 * const value: KazuName = KAZU_NAMES["number-place"];
 * console.log(value);
 * ```
 */
export type KazuName = {
  /** The name players search for. */
  en: string;
  /** The Japanese name. */
  ja: string;
  /** The French name. */
  fr: string;
  /** Other names the same puzzle goes by. */
  alsoKnownAs: readonly string[];
  /** How it is played, in a line. */
  tagline: { en: string; ja: string; fr: string };
  /** The rules, a few lines each. */
  rules: { en: readonly string[]; ja: readonly string[]; fr: readonly string[] };
  /** Where it comes from, in a sentence. */
  origin: { en: string; ja: string; fr: string };
};

/** Puzzle names, aliases, rules, origins and introductory copy by native kind.
 *
 * @example
 * ```ts
 * import { KAZU_NAMES } from "@johnmorrisdotca/kazu/draw";
 * console.log(KAZU_NAMES);
 * ```
 */
export const KAZU_NAMES: Record<KazuKind, KazuName> = {
  "number-place": {
    en: "Sudoku",
    ja: "ナンプレ",
    fr: "Sudoku",
    alsoKnownAs: ["Number Place", "Nanpure"],
    tagline: {
      en: "Fill the grid so every row, column and box holds each number once.",
      ja: "どの行、列、ブロックにも、同じ数字が一つずつ入るように、盤を埋めます。",
      fr: "Remplissez la grille de façon que chaque ligne, chaque colonne et chaque bloc contienne chaque nombre une seule fois.",
    },
    rules: {
      en: [
        "Fill every empty cell with a number from 1 up to the side of the grid, so that each row, each column and each box holds every number exactly once.",
        "The numbers already printed are the givens. They stay where they are, and every puzzle has exactly one answer that fits them.",
        "The 16×16 Giant has sixteen symbols: 1 to 9, then A to G for 10 to 16. The 25×25 Colossus has twenty-five: A to P for 10 to 25.",
        "Easy yields to reasoning alone: every cell can be found from what is already there. Medium and hard ask you to try something and see.",
      ],
      ja: [
        "空いているマスに、1から盤の一辺の数までの数字を入れます。どの行、列、ブロックにも、同じ数字が一つずつ入ります。",
        "最初から書かれている数字はそのままです。どの問題も、答えはちょうど一つだけです。",
        "16×16の「特大」は、1から9までの数字に、10から16までを表すAからGを足した16種類を使います。25×25の「巨大」は、10から25までを表すAからPまでを使う25種類です。",
        "やさしい問題は、推理だけで全部のマスが決まります。ふつうとむずかしい問題では、試してみる場面があります。",
      ],
      fr: [
        "Remplissez chaque case vide avec un nombre de 1 à N, où N est le nombre de cases d'un côté de la grille, de façon que chaque ligne, chaque colonne et chaque bloc contienne chaque nombre exactement une fois.",
        "Les nombres déjà imprimés sont les chiffres donnés. Ils restent à leur place, et chaque casse-tête a exactement une solution qui les respecte.",
        "Le Géant 16×16 compte seize symboles\u00a0: de 1 à 9, puis de A à G pour 10 à 16. Le Colossal 25×25 en compte vingt-cinq\u00a0: de A à P pour 10 à 25.",
        "Le niveau facile se résout par le raisonnement seul\u00a0: chaque case se déduit de ce qui est déjà là. Les niveaux moyen et difficile demandent de faire des essais.",
      ],
    },
    origin: {
      en: "Howard Garns's Number Place, printed by Dell in 1979; Nikoli took it to Japan in 1984 and named it Sudoku.",
      ja: "1979年にデル社が載せた、ハワード・ガーンズの「ナンバー・プレース」です。1984年にニコリが日本に紹介し、数独と名づけました。",
      fr: "Number Place de Howard Garns, publié par Dell en 1979. Nikoli l'a fait connaître au Japon en 1984 et l'a baptisé Sudoku.",
    },
  },
  jigsaw: {
    en: "Jigsaw Sudoku",
    ja: "変形ナンプレ",
    fr: "Sudoku Jigsaw",
    alsoKnownAs: ["Nonomino", "Irregular Sudoku"],
    tagline: {
      en: "Sudoku with the boxes cut into irregular regions.",
      ja: "ブロックが、いびつな形の領域に変わったナンプレです。",
      fr: "Un sudoku dont les blocs sont remplacés par des régions irrégulières.",
    },
    rules: {
      en: [
        "Fill every empty cell with a number from 1 up to the side of the grid, so that each row, each column and each outlined region holds every number exactly once.",
        "The regions are drawn in heavier lines, and each has as many cells as the grid is wide, in a shape of its own.",
        "Every puzzle has exactly one answer. Easy yields to reasoning alone.",
      ],
      ja: [
        "空いているマスに、1から盤の一辺の数までの数字を入れます。どの行、列、太線で囲まれた領域にも、同じ数字が一つずつ入ります。",
        "領域は太い線で描かれ、どれも盤の一辺と同じ数のマスでできていて、形はそれぞれ違います。",
        "どの問題も、答えはちょうど一つです。やさしい問題は、推理だけで解けます。",
      ],
      fr: [
        "Remplissez chaque case vide avec un nombre de 1 à N, où N est le nombre de cases d'un côté de la grille, de façon que chaque ligne, chaque colonne et chaque région délimitée contienne chaque nombre exactement une fois.",
        "Les régions sont tracées en traits plus épais. Chacune compte autant de cases que la grille est large, avec une forme bien à elle.",
        "Chaque casse-tête a exactement une solution. Le niveau facile se résout par le raisonnement seul.",
      ],
    },
    origin: {
      en: "Sudoku with its boxes traded for irregular shapes, printed under names such as Nonomino and Jigsaw Sudoku. With no boxes it is not tied to sides that divide evenly, so it comes at five and seven as well.",
      ja: "ブロックをいびつな形に置きかえたナンプレで、ノノミノやジグソー数独などの名前で載っています。ブロックがないので、5×5や7×7もあります。",
      fr: "Un sudoku dont les blocs sont remplacés par des formes irrégulières, publié sous des noms comme Nonomino et Sudoku Jigsaw. Sans blocs, la taille de la grille n'a pas à se diviser en rectangles\u00a0: il existe donc aussi en 5×5 et en 7×7.",
    },
  },
  diagonal: {
    en: "Diagonal Sudoku",
    ja: "対角ナンプレ",
    fr: "Sudoku diagonal",
    alsoKnownAs: ["Sudoku X", "X-Sudoku"],
    tagline: {
      en: "Sudoku where the two long diagonals must hold each number once too.",
      ja: "二本の対角線にも、同じ数字が一つずつ入るナンプレです。",
      fr: "Un sudoku où les deux grandes diagonales doivent aussi contenir chaque nombre une seule fois.",
    },
    rules: {
      en: [
        "Fill every empty cell with a number from 1 up to the side of the grid, so that each row, each column and each box holds every number exactly once.",
        "The two long diagonals, shaded corner to corner, must each hold every number exactly once as well.",
        "Every puzzle has exactly one answer, and the diagonals are part of reaching it: fewer numbers are printed than a plain grid would need.",
      ],
      ja: [
        "空いているマスに、1から盤の一辺の数までの数字を入れます。どの行、列、ブロックにも、同じ数字が一つずつ入ります。",
        "角から角へ色のついた二本の対角線にも、同じ数字が一つずつ入ります。",
        "どの問題も、答えはちょうど一つです。対角線も手がかりなので、ふつうの盤より書かれている数字は少なめです。",
      ],
      fr: [
        "Remplissez chaque case vide avec un nombre de 1 à N, où N est le nombre de cases d'un côté de la grille, de façon que chaque ligne, chaque colonne et chaque bloc contienne chaque nombre exactement une fois.",
        "Les deux grandes diagonales, ombrées d'un coin à l'autre, doivent elles aussi contenir chaque nombre exactement une fois.",
        "Chaque casse-tête a exactement une solution, et les diagonales servent à la trouver\u00a0: il y a moins de nombres imprimés que dans une grille ordinaire.",
      ],
    },
    origin: {
      en: "The most common extra rule laid on Sudoku: the two diagonals count as groups as well. Newspapers print it as Sudoku X.",
      ja: "ナンプレにいちばんよく足される決まりで、二本の対角線もグループとして数えます。新聞では「数独X」の名で載っています。",
      fr: "La règle supplémentaire la plus courante ajoutée au sudoku\u00a0: les deux diagonales comptent aussi comme des groupes. Les journaux l'impriment sous le nom de Sudoku X.",
    },
  },
  "sum-cages": {
    en: "Killer Sudoku",
    ja: "サムナンプレ",
    fr: "Sudoku Killer",
    alsoKnownAs: ["Sumdoku", "Sum Number Place"],
    tagline: {
      en: "Sudoku with almost no numbers printed: dashed cages each give the sum of the numbers inside them.",
      ja: "数字はほとんど書かれていません。点線の囲みごとに、中の数字の合計だけが示されます。",
      fr: "Un sudoku presque sans nombres imprimés\u00a0: chaque cage en pointillés donne la somme des nombres qu'elle contient.",
    },
    rules: {
      en: [
        "Fill every cell with a number from 1 up to the side of the grid, so that each row, each column and each box holds every number exactly once.",
        "The dashed outlines are cages. The small number in a cage's corner is the sum of the numbers inside it, and no number appears twice in one cage.",
        "Almost nothing is printed: the sums are the clues. Every puzzle has exactly one answer, and the harder levels have fewer, bigger cages.",
      ],
      ja: [
        "すべてのマスに、1から盤の一辺の数までの数字を入れます。どの行、列、ブロックにも、同じ数字が一つずつ入ります。",
        "点線で囲まれた部分が「囲み」です。囲みの角の小さな数字は、中の数字の合計で、同じ数字は一つの囲みに二度入りません。",
        "ほとんど何も書かれておらず、合計が手がかりです。どの問題も答えはちょうど一つで、むずかしいほど囲みは大きく、数は少なくなります。",
      ],
      fr: [
        "Remplissez chaque case avec un nombre de 1 à N, où N est le nombre de cases d'un côté de la grille, de façon que chaque ligne, chaque colonne et chaque bloc contienne chaque nombre exactement une fois.",
        "Les contours en pointillés sont des cages. Le petit nombre dans le coin d'une cage est la somme des nombres qu'elle contient, et aucun nombre n'apparaît deux fois dans une même cage.",
        "Presque rien n'est imprimé\u00a0: les sommes sont les indices. Chaque casse-tête a exactement une solution, et les niveaux plus difficiles ont des cages moins nombreuses et plus grandes.",
      ],
    },
    origin: {
      en: "Played in Japan in the 1990s as sum number place, and made famous as Killer Sudoku by The Times in 2005.",
      ja: "1990年代の日本で「サムナンプレ」として遊ばれ、2005年に英国のタイムズ紙が「キラー数独」として広めました。",
      fr: "Joué au Japon dans les années 1990 sous le nom de sum number place, puis rendu célèbre sous le nom de Killer Sudoku par The Times en 2005.",
    },
  },
  "more-or-less": {
    en: "Futoshiki",
    ja: "不等式",
    fr: "Futoshiki",
    alsoKnownAs: ["Unequal", "Greater Than Sudoku"],
    tagline: {
      en: "Fill the square so every row and column holds each number once, and every more-than mark is true.",
      ja: "どの行と列にも同じ数字が一つずつ入り、不等号がすべて正しくなるように、盤を埋めます。",
      fr: "Remplissez le carré de façon que chaque ligne et chaque colonne contienne chaque nombre une seule fois, et que chaque signe d'inégalité soit juste.",
    },
    rules: {
      en: [
        "Fill every cell with a number from 1 up to the side of the square, so that each row and each column holds every number exactly once.",
        "A mark between two cells says which is the bigger: the open end faces the larger number, the point the smaller.",
        "Every puzzle has exactly one answer, and every mark and given is needed to reach it.",
      ],
      ja: [
        "すべてのマスに、1から盤の一辺の数までの数字を入れます。どの行にも列にも、同じ数字が一つずつ入ります。",
        "二つのマスのあいだの印は、どちらが大きいかを示します。開いているほうが大きい数字、とがっているほうが小さい数字です。",
        "どの問題も、答えはちょうど一つです。書かれている数字と印は、すべて必要なものだけです。",
      ],
      fr: [
        "Remplissez chaque case avec un nombre de 1 à N, où N est le nombre de cases d'un côté du carré, de façon que chaque ligne et chaque colonne contienne chaque nombre exactement une fois.",
        "Un signe entre deux cases indique laquelle est la plus grande\u00a0: l'ouverture est tournée vers le plus grand nombre, la pointe vers le plus petit.",
        "Chaque casse-tête a exactement une solution, et chaque signe et chaque nombre donné est nécessaire pour y arriver.",
      ],
    },
    origin: {
      en: "Futoshiki 不等式, Tamaki Seimiya's puzzle of 2001, which Nikoli published.",
      ja: "2001年に日本で考案された不等式のパズルで、ニコリが載せました。",
      fr: "Futoshiki 不等式, casse-tête créé par Tamaki Seimiya en 2001 et publié par Nikoli.",
    },
  },
  towers: {
    en: "Skyscrapers",
    ja: "摩天楼",
    fr: "Gratte-ciel",
    alsoKnownAs: ["Towers", "Building Heights"],
    tagline: {
      en: "Every number is a tower's height. The clues around the edge say how many towers you can see from there.",
      ja: "数字は塔の高さです。盤の外の数字は、そこから見える塔の数を表します。",
      fr: "Chaque nombre est la hauteur d'une tour. Les indices autour de la grille indiquent combien de tours on peut voir depuis cet endroit.",
    },
    rules: {
      en: [
        "Fill every cell with a tower from 1 up to the side of the square, so that each row and each column holds every height exactly once.",
        "A number outside the square says how many towers can be seen looking in from there. A taller tower hides every shorter one behind it.",
        "So a 1 means the tallest tower stands right beside the clue, and a clue as big as the square means the towers climb one step at a time.",
      ],
      ja: [
        "すべてのマスに、1から盤の一辺の数までの高さの塔を置きます。どの行にも列にも、同じ高さが一つずつ入ります。",
        "盤の外の数字は、そこから中を見たときに見える塔の数です。高い塔は、その後ろの低い塔を隠します。",
        "つまり、1は一番高い塔がすぐ隣にあること、盤の一辺と同じ数は、塔が一段ずつ高くなることを意味します。",
      ],
      fr: [
        "Remplissez chaque case avec une tour de hauteur 1 à N, où N est le nombre de cases d'un côté du carré, de façon que chaque ligne et chaque colonne contienne chaque hauteur exactement une fois.",
        "Un nombre à l'extérieur du carré indique combien de tours on voit en regardant vers l'intérieur à partir de là. Une tour plus haute cache toutes les plus basses derrière elle.",
        "Ainsi, un 1 signifie que la plus haute tour se trouve juste à côté de l'indice, et un indice aussi grand que le carré signifie que les tours montent d'une marche à la fois.",
      ],
    },
    origin: {
      en: "A Japanese logic puzzle known in English as Skyscrapers, set at the first World Puzzle Championship in 1992; Simon Tatham's puzzle collection calls it Towers.",
      ja: "英語ではスカイスクレイパーと呼ばれる日本のロジックパズルで、1992年の第1回世界パズル選手権で出題されました。",
      fr: "Un casse-tête de logique japonais connu en anglais sous le nom de Skyscrapers, proposé au premier Championnat du monde de casse-tête en 1992. La collection de casse-tête de Simon Tatham l'appelle Towers.",
    },
  },
};

/** What each side is for, under its size on a chooser: the quick one, the usual one, the long one.
 *
 * @example
 * ```ts
 * import { KAZU_SIZE_NAMES } from "@johnmorrisdotca/kazu/draw";
 * console.log(KAZU_SIZE_NAMES);
 * ```
 */
export const KAZU_SIZE_NAMES: Record<KazuKind, Record<number, { en: string; ja: string; fr: string }>> = {
  "number-place": {
    4: { en: "Quick", ja: "速", fr: "Rapide" },
    6: { en: "Short", ja: "短", fr: "Court" },
    9: { en: "Classic", ja: "定番", fr: "Classique" },
    16: { en: "Giant", ja: "特大", fr: "Géant" },
    25: { en: "Colossus", ja: "巨大", fr: "Colossal" },
  },
  jigsaw: {
    5: { en: "Quick", ja: "速", fr: "Rapide" },
    6: { en: "Short", ja: "短", fr: "Court" },
    7: { en: "Standard", ja: "定番", fr: "Standard" },
    9: { en: "Classic", ja: "本格", fr: "Classique" },
  },
  diagonal: { 6: { en: "Short", ja: "短", fr: "Court" }, 9: { en: "Classic", ja: "定番", fr: "Classique" } },
  "sum-cages": { 6: { en: "Short", ja: "短", fr: "Court" }, 9: { en: "Classic", ja: "定番", fr: "Classique" } },
  "more-or-less": {
    4: { en: "Quick", ja: "速", fr: "Rapide" },
    5: { en: "Standard", ja: "定番", fr: "Standard" },
    6: { en: "Longer", ja: "長め", fr: "Plus long" },
    7: { en: "Long", ja: "長", fr: "Long" },
  },
  towers: {
    4: { en: "Quick", ja: "速", fr: "Rapide" },
    5: { en: "Standard", ja: "定番", fr: "Standard" },
    6: { en: "Longer", ja: "長め", fr: "Plus long" },
    7: { en: "Long", ja: "長", fr: "Long" },
  },
};
