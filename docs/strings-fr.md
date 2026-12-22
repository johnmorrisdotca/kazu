# Kazu's words, in English and French

Made from `src/strings.ts` and `src/tags.ts` by `pnpm docs:make`.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown. A line
with `One` at the end of its name is the singular, said in English and French when the count is 1.

| Name | English | French |
| --- | --- | --- |
| `board` | {name} puzzle, {size} by {size} | Casse-tête {name}, {size} par {size} |
| `cell` | row {row}, column {col} | ligne {row}, colonne {col} |
| `cellEmpty` | {cell}, empty | {cell}, vide |
| `cellValue` | {cell}, {value} | {cell}, {value} |
| `cellGiven` | {cell}, {value}, printed | {cell}, {value}, donné |
| `cellNotes` | {cell}, empty, pencil marks {notes} | {cell}, vide, notes {notes} |
| `cellConflict` | {cell}, {value}, breaks a rule | {cell}, {value}, enfreint une règle |
| `cageSum` | a cage adding to {sum} | une cage dont la somme est {sum} |
| `clueTop` | Towers seen from the top of column {at}: {n} | Tours visibles depuis le haut de la colonne {at} : {n} |
| `clueBottom` | Towers seen from the bottom of column {at}: {n} | Tours visibles depuis le bas de la colonne {at} : {n} |
| `clueLeft` | Towers seen from the left of row {at}: {n} | Tours visibles depuis la gauche de la ligne {at} : {n} |
| `clueRight` | Towers seen from the right of row {at}: {n} | Tours visibles depuis la droite de la ligne {at} : {n} |
| `markLess` | {a} is smaller than {b} | {a} est inférieur à {b} |
| `solved` | Solved. Every cell is filled and right. | Résolu. Chaque case est remplie et juste. |
| `solvedIn` | Solved in {time}. Every cell is filled and right. | Résolu en {time}. Chaque case est remplie et juste. |
| `tap` | Tap a cell, then a number. | Touchez une case, puis un chiffre. |
| `tapPencil` | Pencil marks are on: tap a number to note it in the cell. | Les notes sont activées : touchez un chiffre pour le noter dans la case. |
| `keys` | Arrow keys move, a number fills the cell, Backspace empties it, N turns pencil marks on or off. | Les flèches déplacent la sélection, un chiffre remplit la case, Retour arrière la vide, N active ou désactive les notes. |
| `keysColossus` | Arrow keys move, a number or a letter from A to P fills the cell, Backspace empties it, the slash key turns pencil marks on or off (N is a number here). | Les flèches déplacent la sélection, un chiffre ou une lettre de A à P remplit la case, Retour arrière la vide, la touche barre oblique active ou désactive les notes (ici, N est un chiffre). |
| `undo` | Undo | Annuler |
| `pencil` | Pencil | Notes |
| `pencilTitle` | Write small notes in a cell instead of a number | Écrire de petites notes dans une case plutôt qu'un chiffre |
| `erase` | Erase the cell | Effacer la case |
| `hint` | Hint | Indice |
| `hintTitle` | Show the next cell you could fill in, and why | Montrer la prochaine case à remplir, et pourquoi |
| `check` | Check | Vérifier |
| `checkTitle` | Say how many cells are wrong, without saying which | Indiquer combien de cases sont fausses, sans dire lesquelles |
| `restart` | Restart | Recommencer |
| `clock` | Time | Temps |
| `pad` | Numbers | Chiffres |
| `padNumber` | Number {n} | Chiffre {n} |
| `padDone` | Number {n}, all placed | Chiffre {n}, tous placés |
| `full` | Every cell is filled, and it is not right yet. | Toutes les cases sont remplies, mais ce n'est pas encore juste. |
| `checkRight` | Everything filled in so far is right. | Tout ce qui est rempli jusqu'ici est juste. |
| `checkWrong` | {wrong} cells are wrong, {empty} still to fill. | {wrong} cases sont fausses, encore {empty} à remplir. |
| `checkWrongOne` | {wrong} cell is wrong, {empty} still to fill. | {wrong} case est fausse, encore {empty} à remplir. |
| `checkWrongNoneEmpty` | {wrong} cells are wrong. | {wrong} cases sont fausses. |
| `checkWrongNoneEmptyOne` | {wrong} cell is wrong. | {wrong} case est fausse. |
| `checkOnlyEmpty` | Nothing wrong so far, {empty} still to fill. | Aucune erreur jusqu'ici, encore {empty} à remplir. |
| `conflicts` | {n} cells break a rule. | {n} cases enfreignent une règle. |
| `conflictsOne` | {n} cell breaks a rule. | {n} case enfreint une règle. |
| `hintOnly` | {cell} can only be {value}: every other number is ruled out by {where}. | La case {cell} ne peut être que {value} : tous les autres chiffres sont exclus par {where}. |
| `hintOnlyBy` | {cell} can only be {value}: every other number is ruled out by {where} and {by}. | La case {cell} ne peut être que {value} : tous les autres chiffres sont exclus par {where} et par {by}. |
| `hintPlace` | In {group}, the {value} can only go in {cell}: no other cell there can hold it. | Dans {group}, le {value} ne peut aller que dans une seule case : {cell}. Aucune autre case ne peut le contenir. |
| `hintAnswer` | {cell} is {value}. Nothing here follows from a single step, so this is the answer's own number. | La case {cell} est {value}. Rien ici ne se déduit en une seule étape, voici donc le chiffre de la solution elle-même. |
| `hintReplaces` | What is in {cell} now is wrong.  | Le contenu actuel de la case {cell} est faux.  |
| `hintDone` | Every cell is right. | Toutes les cases sont justes. |
| `whereNumberPlace` | its row, column and box | sa ligne, sa colonne et son bloc |
| `whereDiagonal` | its row, column, box and diagonal | sa ligne, sa colonne, son bloc et sa diagonale |
| `whereJigsaw` | its row, column and region | sa ligne, sa colonne et sa région |
| `whereSumCages` | its row, column, box and cage | sa ligne, sa colonne, son bloc et sa cage |
| `whereMoreOrLess` | its row and column | sa ligne et sa colonne |
| `whereTowers` | its row and column | sa ligne et sa colonne |
| `byCage` | the cage's sum | la somme de la cage |
| `byMarks` | the more-than marks | les signes d'inégalité |
| `byClues` | the clues round the edge | les indices autour de la grille |
| `groupRow` | row {n} | la ligne {n} |
| `groupColumn` | column {n} | la colonne {n} |
| `groupBox` | box {n} | le bloc {n} |
| `groupRegion` | region {n} | la région {n} |
| `groupDiagonal` | the diagonal from the top left | la diagonale partant du haut à gauche |
| `groupDiagonalOther` | the diagonal from the top right | la diagonale partant du haut à droite |
| `paused` | Paused | En pause |

## Puzzle mechanics

| Tag | English | French |
| --- | --- | --- |
| `number-placement` | Number placement / fill in numbers / digit placement | Placement de nombres / placer des nombres |
| `latin-square` | Latin square / latin squares | Carré latin / carrés latins |
| `arithmetic` | Arithmetic / calculation | Calcul / arithmétique |
| `sum-cages` | Sum cages / sum cage / cage sums | Sommes en cages / cages de somme |
| `inequality` | Inequality / inequalities / greater than / less than | Inégalité / inégalités |
| `visibility` | Visibility / sight lines / line of sight | Visibilité / ligne de vue |
| `path` | Path / paths / connected path | Chemin / chemins / tracé |
| `loop` | Loop / single loop / closed loop / loops | Boucle / boucle unique |
| `region-partition` | Region partition / divide into regions / partition the grid | Découpage en régions / division en régions |
| `rectangles` | Rectangles / rectangle / rectangle tiling | Rectangles / découpage en rectangles |
| `shading` | Shading / shade cells / black squares | Cases à noircir / cases noires |
| `lighting` | Lighting / light bulbs / illumination | Éclairage / ampoules |
| `adjacency` | Adjacency / adjacent cells / neighboring cells / neighbouring cells | Voisinage / cases voisines |
| `line-marks` | Line marks / horizontal and vertical marks | Traits verticaux et horizontaux / orientation des traits |
