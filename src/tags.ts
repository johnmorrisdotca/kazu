/** A puzzle mechanic with names and search terms in the three supported languages.
 *
 * @example
 * ```ts
 * import { TAGS, type KazuTag } from "@johnmorrisdotca/kazu";
 * const tag: KazuTag | undefined = TAGS.find(({ id }) => id === "loop");
 * console.log(tag?.en);
 * ```
 */
export type KazuTag = {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  readonly reading: string;
  readonly fr: string;
  readonly parent?: string;
  readonly search: Readonly<Record<"en" | "ja" | "fr", readonly string[]>>;
};

/** The translated names, readings, synonyms and parents of the puzzle mechanics.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/kazu";
 * console.log(TAGS.map(({ id, en }) => [id, en]));
 * ```
 */
export const TAGS = [
  {
    id: "number-placement",
    en: "Number placement",
    ja: "数字入れ",
    reading: "すうじいれ",
    fr: "Placement de nombres",
    search: { en: ["fill in numbers", "digit placement"], ja: ["数字を入れる"], fr: ["placer des nombres"] },
  },
  {
    id: "latin-square",
    en: "Latin square",
    ja: "ラテン方格",
    reading: "らてんほうかく",
    fr: "Carré latin",
    parent: "number-placement",
    search: { en: ["latin squares"], ja: ["ラテン方陣", "ラテンほうかく"], fr: ["carrés latins"] },
  },
  {
    id: "arithmetic",
    en: "Arithmetic",
    ja: "計算",
    reading: "けいさん",
    fr: "Calcul",
    search: { en: ["calculation"], ja: ["算数"], fr: ["arithmétique"] },
  },
  {
    id: "sum-cages",
    en: "Sum cages",
    ja: "囲みの合計",
    reading: "かこみのごうけい",
    fr: "Sommes en cages",
    parent: "arithmetic",
    search: { en: ["sum cage", "cage sums"], ja: ["ケージの合計"], fr: ["cages de somme"] },
  },
  {
    id: "inequality",
    en: "Inequality",
    ja: "大小くらべ",
    reading: "だいしょうくらべ",
    fr: "Inégalité",
    search: { en: ["inequalities", "greater than", "less than"], ja: ["不等号"], fr: ["inégalités"] },
  },
  {
    id: "visibility",
    en: "Visibility",
    ja: "見える数",
    reading: "みえるかず",
    fr: "Visibilité",
    search: { en: ["sight lines", "line of sight"], ja: ["見通し"], fr: ["ligne de vue"] },
  },
  {
    id: "path",
    en: "Path",
    ja: "道つなぎ",
    reading: "みちつなぎ",
    fr: "Chemin",
    search: { en: ["paths", "connected path"], ja: ["道をつなぐ"], fr: ["chemins", "tracé"] },
  },
  {
    id: "loop",
    en: "Loop",
    ja: "輪づくり",
    reading: "わづくり",
    fr: "Boucle",
    parent: "path",
    search: { en: ["single loop", "closed loop", "loops"], ja: ["一つの輪", "ループ"], fr: ["boucle unique"] },
  },
  {
    id: "region-partition",
    en: "Region partition",
    ja: "領域分割",
    reading: "りょういきぶんかつ",
    fr: "Découpage en régions",
    search: { en: ["divide into regions", "partition the grid"], ja: ["区切り"], fr: ["division en régions"] },
  },
  {
    id: "rectangles",
    en: "Rectangles",
    ja: "長方形",
    reading: "ちょうほうけい",
    fr: "Rectangles",
    parent: "region-partition",
    search: { en: ["rectangle", "rectangle tiling"], ja: ["四角形"], fr: ["découpage en rectangles"] },
  },
  {
    id: "shading",
    en: "Shading",
    ja: "マスぬり",
    reading: "ますぬり",
    fr: "Cases à noircir",
    search: { en: ["shade cells", "black squares"], ja: ["黒マス"], fr: ["cases noires"] },
  },
  {
    id: "lighting",
    en: "Lighting",
    ja: "明かり",
    reading: "あかり",
    fr: "Éclairage",
    parent: "visibility",
    search: { en: ["light bulbs", "illumination"], ja: ["電球"], fr: ["ampoules"] },
  },
  {
    id: "adjacency",
    en: "Adjacency",
    ja: "となり合うマス",
    reading: "となりあうます",
    fr: "Voisinage",
    search: {
      en: ["adjacent cells", "neighboring cells", "neighbouring cells"],
      ja: ["隣接"],
      fr: ["cases voisines"],
    },
  },
  {
    id: "line-marks",
    en: "Line marks",
    ja: "縦線と横線",
    reading: "たてせんとよこせん",
    fr: "Traits verticaux et horizontaux",
    search: { en: ["horizontal and vertical marks"], ja: ["線の向き"], fr: ["orientation des traits"] },
  },
] as const satisfies readonly KazuTag[];
