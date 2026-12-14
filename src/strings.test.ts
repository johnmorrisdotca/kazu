import { describe, expect, it } from "vitest";
import { AKARI_STRINGS } from "./akari-strings.ts";
import { CROSS_SUMS_STRINGS } from "./cross-sums-strings.ts";
import { heyawakeWords } from "./heyawake-strings.ts";
import { HITORI_STRINGS } from "./hitori-strings.ts";
import { JUOSAN_STRINGS } from "./juosan-strings.ts";
import { KAZU_KINDS, KAZU_SPECS } from "./kinds.ts";
import { LOOP_STRINGS } from "./loop-strings.ts";
import { MASYU_STRINGS } from "./masyu-strings.ts";
import { KAZU_NAMES, KAZU_SIZE_NAMES } from "./names.ts";
import { NURIKABE_STRINGS } from "./nurikabe-strings.ts";
import { REGIONS_STRINGS } from "./regions-strings.ts";
import { RIPPLE_STRINGS } from "./ripple-strings.ts";
import { SHIKAKU_STRINGS } from "./shikaku-strings.ts";
import { KAZU_STRINGS, kazuLanguageOf, kazuNameOf, kazuSay } from "./strings.ts";
import { YAJILIN_STRINGS } from "./yajilin-strings.ts";

describe("the words", () => {
  it("say every line in every language, with the same values to fill in", () => {
    const placeholders = (line: string) => [...line.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
    for (const language of ["ja", "fr"] as const) {
      for (const key of Object.keys(KAZU_STRINGS.en)) {
        if (language === "ja" && /One$/.test(key)) continue;
        expect(KAZU_STRINGS[language][key], `${language} ${key}`).toBeDefined();
        expect(placeholders(KAZU_STRINGS[language][key]!), `${language} ${key}`).toEqual(
          placeholders(KAZU_STRINGS.en[key]!),
        );
      }
      for (const key of Object.keys(KAZU_STRINGS[language])) expect(KAZU_STRINGS.en[key], `en ${key}`).toBeDefined();
    }
  });

  it("give every puzzle's player the same lines in English, Japanese and French, none empty", () => {
    const tables = {
      akari: AKARI_STRINGS,
      crossSums: CROSS_SUMS_STRINGS,
      heyawake: { en: heyawakeWords("en"), ja: heyawakeWords("ja"), fr: heyawakeWords("fr") },
      hitori: HITORI_STRINGS,
      juosan: JUOSAN_STRINGS,
      loop: LOOP_STRINGS,
      masyu: MASYU_STRINGS,
      nurikabe: NURIKABE_STRINGS,
      regions: REGIONS_STRINGS,
      ripple: RIPPLE_STRINGS,
      shikaku: SHIKAKU_STRINGS,
      yajilin: YAJILIN_STRINGS,
    };
    const placeholders = (line: string) => [...line.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
    for (const [puzzle, table] of Object.entries(tables)) {
      const en = table.en as Record<string, string | readonly string[]>;
      for (const language of ["ja", "fr"] as const) {
        const words = table[language] as Record<string, string | readonly string[]>;
        expect(Object.keys(words), `${puzzle} ${language}`).toEqual(Object.keys(en));
        for (const [key, line] of Object.entries(words)) {
          const lines = typeof line === "string" ? [line] : line;
          const english = typeof en[key] === "string" ? [en[key] as string] : (en[key] as readonly string[]);
          expect(lines.length, `${puzzle} ${language} ${key}`).toBe(english.length);
          lines.forEach((one, at) => {
            expect(one.trim(), `${puzzle} ${language} ${key}`).not.toBe("");
            expect(placeholders(one), `${puzzle} ${language} ${key}`).toEqual(placeholders(english[at]!));
          });
        }
      }
    }
  });

  it("fills a value in, says a line in the singular for one, and gives the key itself for a line it does not have", () => {
    expect(kazuSay("en", "checkWrong", { wrong: 3, empty: 2 })).toBe("3 cells are wrong, 2 still to fill.");
    expect(kazuSay("en", "checkWrong", { wrong: 1, empty: 2 })).toBe("1 cell is wrong, 2 still to fill.");
    expect(kazuSay("ja", "checkWrong", { wrong: 1, empty: 2 })).toBe("まちがいが1マス、まだ空きが2マスあります。");
    expect(kazuSay("fr", "checkWrong", { wrong: 3, empty: 2 })).toBe("3 cases sont fausses, encore 2 à remplir.");
    expect(kazuSay("fr", "checkWrong", { wrong: 1, empty: 2 })).toBe("1 case est fausse, encore 2 à remplir.");
    expect(kazuSay("fr", "cell", { row: 2, col: 5 })).toBe("ligne 2, colonne 5");
    expect(kazuSay("en", "nothing here")).toBe("nothing here");
    expect(kazuSay("en", "cell", { row: 2 })).toBe("row 2, column {col}");
  });

  it("reads a language from a tag: Japanese for ja, French for fr, English for the rest", () => {
    expect(["ja", "ja-JP", "JA", "en", "fr", "fr-CA", "FR", "de", "", null, undefined].map(kazuLanguageOf)).toEqual([
      "ja",
      "ja",
      "ja",
      "en",
      "fr",
      "fr",
      "fr",
      "en",
      "en",
      "en",
      "en",
    ]);
  });

  it("names every puzzle, with its rules, its origin and a name for every size it offers, in every language", () => {
    for (const kind of KAZU_KINDS) {
      const info = KAZU_NAMES[kind];
      for (const language of ["en", "ja", "fr"] as const) {
        expect(kazuNameOf(kind, language).length).toBeGreaterThan(1);
        expect(info.tagline[language].length).toBeGreaterThan(10);
        expect(info.rules[language].length).toBeGreaterThanOrEqual(3);
        expect(info.origin[language].length).toBeGreaterThan(10);
      }
      expect(info.rules.ja).toHaveLength(info.rules.en.length);
      expect(info.rules.fr).toHaveLength(info.rules.en.length);
      expect(Object.keys(KAZU_SIZE_NAMES[kind]).map(Number)).toEqual([...KAZU_SPECS[kind].sizes]);
      for (const size of Object.values(KAZU_SIZE_NAMES[kind])) expect(size.fr.length).toBeGreaterThan(1);
    }
    expect(KAZU_NAMES["number-place"].ja).toBe("ナンプレ");
    expect(Object.values(KAZU_NAMES).some((info) => info.ja.includes("数独"))).toBe(false);
  });
});
