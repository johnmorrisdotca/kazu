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
      .locator("main :is(p, li):not(footer *, [class^='fam-'] *, kazoku-embed-panel *)")
      .allInnerTexts();
    expect(lines.some((line) => JAPANESE.test(line))).toBe(true);
    expect(lines.filter((line) => /[A-Za-z]+(?:[ ,]+[A-Za-z]+){3}/.test(line) && !JAPANESE.test(line))).toEqual([]);
  });

test("the front page names every grid puzzle in the reader's language", async ({ page }) => {
  await serve(page);
  const links = page.locator("#grid-puzzles a.fam-chip");
  await page.goto("/?lang=ja");
  await expect(links).toHaveCount(GAMES.length);
  await expect(links.first()).toHaveText("四角に切れ");
  for (const name of await links.allInnerTexts()) expect(name).toMatch(JAPANESE);
  await page.goto("/?lang=en");
  await expect(links.first()).toHaveText("Shikaku");
});

for (const lang of ["en", "ja"]) {
  test(`How to play has a choice for every puzzle in ${lang}`, async ({ page }) => {
    await serve(page);
    await page.goto(`/?lang=${lang}&kind=towers&seed=42#rules-list`);
    const tabs = page.locator("[data-family-tabs]");
    await expect(tabs.locator("#tab-how")).toHaveAttribute("aria-selected", "true");
    const choices = tabs.locator("#rule-kinds button.fam-chip");
    await expect(choices).toHaveCount(6 + GAMES.length);
    await expect(tabs.locator('#rule-kinds [aria-pressed="true"]')).toHaveAttribute("data-value", "towers");
    for (const choice of await choices.all()) {
      await choice.click();
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      await expect(tabs.locator("#rules-title")).toContainText(await choice.textContent());
      const lines = await tabs.locator("#rules-list li").allInnerTexts();
      expect(lines.length).toBeGreaterThanOrEqual(3);
      expect(lines.length).toBeLessThanOrEqual(6);
      for (const line of lines) expect(JAPANESE.test(line)).toBe(lang === "ja");
    }
    await tabs.locator("#tab-play").click();
    await expect(page.locator("#board svg.kazu")).toHaveAttribute("data-kind", "towers");
    await expect(page.locator("#seed")).toContainText("42");
  });
}

test("an old link to the embed panel opens Use it", async ({ page }) => {
  await serve(page);
  await page.goto("/?lang=en&seed=42#embed-panel");
  await expect(page.locator("[data-family-tabs] #tab-use")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("embed-panel")).toBeVisible();
});
