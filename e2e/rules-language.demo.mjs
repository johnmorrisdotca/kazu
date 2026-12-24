// A reader who arrives in Japanese reads every puzzle's rules in Japanese, without touching the language button.
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const GAMES = [
  "shikaku",
  "hitori",
  "nurikabe",
  "akari",
  "juosan",
  "loop",
  "masyu",
  "yajilin",
  "ripple",
  "cross-sums",
  "regions",
  "heyawake",
];
const JAPANESE = /[぀-ヿ一-鿿]/;

for (const game of GAMES)
  test(`${game} opened in Japanese shows no English sentence`, async ({ page }) => {
    await serve(page);
    await page.goto(`/${game}.html?lang=ja`);
    await expect(page.locator("#board svg, #board button").first()).toBeVisible();
    // The page's own paragraphs and rule lines: not the footer, nor what kazoku-ui draws.
    const lines = await page
      .locator("main :is(p, li):not(footer *, [class^='fam-'] *, kazoku-page-credits *, kazoku-embed-panel *)")
      .allInnerTexts();
    expect(lines.some((line) => JAPANESE.test(line))).toBe(true);
    expect(lines.filter((line) => /[A-Za-z]+(?:[ ,]+[A-Za-z]+){3}/.test(line) && !JAPANESE.test(line))).toEqual([]);
  });
