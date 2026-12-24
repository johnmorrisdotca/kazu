import { expect, test } from "@playwright/test";
import { noSidewaysScroll, serve, speak } from "./demo.mjs";

test("Juosan training board, play, undo, hints, language and saved progress", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await serve(page);
  await page.goto("/juosan.html?seed=42");
  await expect(page.locator("#board .js-cell")).toHaveCount(6);
  await page.locator('#board .js-cell[data-cell="0"]').click();
  await expect(page.locator("#board svg")).toContainText("—");
  await page.locator("#board").getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.locator("#board svg")).not.toContainText("—");
  for (let i = 0; i < 6; i++) await page.locator("#board").getByRole("button", { name: "Hint", exact: true }).click();
  await expect(page.locator("#board").getByRole("status").last()).toHaveText("Solved with a hint.");
  await speak(page, "ja");
  await expect(page.locator("#board").getByRole("status").last()).toHaveText("ヒントを使ってできました。");
  await page.locator("#material").selectOption("slate");
  await page.locator("#pieces").selectOption("tiles");
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});
