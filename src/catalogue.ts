import { AKARI_STRINGS } from "./akari-strings.ts";
import { CROSS_SUMS_STRINGS } from "./cross-sums-strings.ts";
import { heyawakeWords } from "./heyawake-strings.ts";
import { HITORI_STRINGS } from "./hitori-strings.ts";
import { JUOSAN_STRINGS } from "./juosan-strings.ts";
import { KAZU_KINDS, type KazuKind } from "./kinds.ts";
import { LOOP_STRINGS } from "./loop-strings.ts";
import { MASYU_STRINGS } from "./masyu-strings.ts";
import { KAZU_NAMES } from "./names.ts";
import { NURIKABE_STRINGS } from "./nurikabe-strings.ts";
import { REGIONS_STRINGS } from "./regions-strings.ts";
import { RIPPLE_STRINGS } from "./ripple-strings.ts";
import { SHIKAKU_STRINGS } from "./shikaku-strings.ts";
import { type KazuTag, TAGS } from "./tags.ts";
import { YAJILIN_STRINGS } from "./yajilin-strings.ts";

type Locale = "en" | "ja" | "fr";
type TagId = (typeof TAGS)[number]["id"];

const gridNames = {
  shikaku: SHIKAKU_STRINGS,
  hitori: HITORI_STRINGS,
  nurikabe: NURIKABE_STRINGS,
  akari: AKARI_STRINGS,
  juosan: JUOSAN_STRINGS,
  loop: LOOP_STRINGS,
  masyu: MASYU_STRINGS,
  yajilin: YAJILIN_STRINGS,
  ripple: RIPPLE_STRINGS,
  "cross-sums": CROSS_SUMS_STRINGS,
  regions: REGIONS_STRINGS,
  heyawake: { en: heyawakeWords("en"), ja: heyawakeWords("ja"), fr: heyawakeWords("fr") },
} satisfies Record<string, Record<Locale, { title: string }>>;

/** The catalogue entry for one puzzle kind, with its names, aliases and inherited tag IDs.
 *
 * @example
 * ```ts
 * import { KAZU_PUZZLE_KINDS, type KazuPuzzleKind } from "@johnmorrisdotca/kazu";
 * const puzzle: KazuPuzzleKind | undefined = KAZU_PUZZLE_KINDS.find(({ id }) => id === "akari");
 * console.log(puzzle?.tags);
 * ```
 */
export type KazuPuzzleKind = Readonly<{
  id: KazuKind | keyof typeof gridNames;
  en: string;
  ja: string;
  fr: string;
  alsoKnownAs: readonly string[];
  tags: readonly TagId[];
}>;

// The player's moves and the constraints that define each kind, as described in the puzzle rules.
const kindTags = {
  "number-place": ["latin-square"],
  jigsaw: ["latin-square"],
  diagonal: ["latin-square"],
  "sum-cages": ["latin-square", "sum-cages"],
  "more-or-less": ["latin-square", "inequality"],
  towers: ["latin-square", "visibility"],
  shikaku: ["rectangles"],
  hitori: ["shading", "adjacency"],
  nurikabe: ["region-partition", "shading", "adjacency"],
  akari: ["lighting", "adjacency"],
  juosan: ["line-marks", "arithmetic"],
  loop: ["loop"],
  masyu: ["loop"],
  yajilin: ["loop", "shading", "adjacency"],
  ripple: ["number-placement", "adjacency"],
  "cross-sums": ["number-placement", "arithmetic"],
  regions: ["number-placement", "region-partition", "adjacency"],
  heyawake: ["shading", "path", "adjacency"],
} as const satisfies Record<KazuPuzzleKind["id"], readonly TagId[]>;

const gridAliases: Partial<Record<keyof typeof gridNames, readonly string[]>> = {
  akari: ["Light Up"],
  loop: ["Slitherlink"],
  "cross-sums": ["Kakuro"],
  regions: ["Fillomino"],
};

const tagsById = new Map<string, KazuTag>(TAGS.map((tag) => [tag.id, tag]));

function tagsOf(id: KazuPuzzleKind["id"]): readonly TagId[] {
  const tags = new Set<TagId>();
  for (const tag of kindTags[id]) {
    let current: TagId | undefined = tag;
    while (current && !tags.has(current)) {
      tags.add(current);
      current = tagsById.get(current)?.parent as TagId | undefined;
    }
  }
  return [...tags].sort();
}

/** All six number puzzles and twelve standalone grid puzzle kinds, in chooser order.
 *
 * @example
 * ```ts
 * import { KAZU_PUZZLE_KINDS } from "@johnmorrisdotca/kazu";
 * console.log(KAZU_PUZZLE_KINDS.map(({ en }) => en));
 * ```
 */
export const KAZU_PUZZLE_KINDS: readonly KazuPuzzleKind[] = [
  ...KAZU_KINDS.map((id) => {
    const { en, ja, fr, alsoKnownAs } = KAZU_NAMES[id];
    return { id, en, ja, fr, alsoKnownAs, tags: tagsOf(id) };
  }),
  ...(Object.keys(gridNames) as (keyof typeof gridNames)[]).map((id) => {
    const { en, ja, fr } = gridNames[id];
    return { id, en: en.title, ja: ja.title, fr: fr.title, alsoKnownAs: gridAliases[id] ?? [], tags: tagsOf(id) };
  }),
];
