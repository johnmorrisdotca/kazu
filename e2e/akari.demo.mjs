import { expect, test } from "@playwright/test";
import { generateAkari } from "../dist/akari-entry.js";
import { noSidewaysScroll, serve, speak } from "./demo.mjs";

test("Akari bulbs, undo, hints, language, materials and restore", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await serve(page);
  await page.goto("/akari.html?seed=42");
  const puzzle = generateAkari(7, 7, 42);
  const whiteCells = puzzle.cells.filter((cell) => cell === null).length;
  await expect(page.locator("#board .ka-cell:not(:disabled)")).toHaveCount(whiteCells);
  const cell = page.locator("#board .ka-cell:not(:disabled)").first();
  await cell.click();
  await expect(page.locator("#board svg circle")).toHaveCount(1);
  await page.locator("#board").getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.locator("#board svg circle")).toHaveCount(0);
  await page.locator("#board").getByRole("button", { name: "Hint", exact: true }).click();
  await expect(page.locator("#board svg circle")).toHaveCount(1);
  await page.locator("#board").getByRole("button", { name: "Just the board", exact: true }).click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);
  await page.locator("#material").selectOption("slate");
  await page.locator("#pieces").selectOption("tiles");
  await speak(page, "ja");
  await expect(page.locator("#board").getByRole("button", { name: "戻す", exact: true })).toBeVisible();
  await noSidewaysScroll(page);
  await page.goto("/akari.html");
  await expect(
    page.locator('#board .ka-cell[aria-label*="照明あり"], #board .ka-cell[aria-label*="lit"]'),
  ).not.toHaveCount(0);
  expect(errors).toEqual([]);
});

for (const [lang, title, words] of [
  ["en", "Rules", "Place bulbs in white squares."],
  ["ja", "ルール", "白マスに電球を置きます。"],
])
  test(`the page shows its rules (${lang})`, async ({ page }) => {
    await serve(page);
    await page.goto(`/akari.html?lang=${lang}`);
    await expect(page.locator("#rules-title")).toHaveText(title);
    await expect(page.locator("#rules")).toContainText(words);
  });
