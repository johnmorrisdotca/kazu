import { expect, test } from "@playwright/test";
import { noSidewaysScroll, serve, speak } from "./demo.mjs";

test("Regions accepts entries, undo and hints, and restores assisted progress", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await serve(page);
  await page.goto("/regions.html?width=4&height=4&level=easy&seed=17");
  await expect(page.locator("#board .regions-cell")).toHaveCount(16);
  const editable = page.locator('#board .regions-cell[aria-label*="empty"]').first();
  await editable.click();
  await page.locator("select[data-number]").selectOption("2");
  await page.locator("#board").getByRole("button", { name: "Enter", exact: true }).click();
  await expect(page.locator('#board .regions-cell[aria-label*="filled"]')).not.toHaveCount(0);
  await page.locator("#board").getByRole("button", { name: "Undo", exact: true }).click();
  await page.locator("#board").getByRole("button", { name: "Hint", exact: true }).click();
  await expect(page.locator("#board .regions-status")).toContainText("follows from the only complete solution");
  await expect
    .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("kazu-regions-v1")).progress))
    .toContain('"helped":true');
  await speak(page, "ja");
  await expect(page.locator("#board").getByRole("button", { name: "戻す", exact: true })).toBeVisible();
  await page.locator("#material").selectOption("slate");
  await page.locator("#pieces").selectOption("tiles");
  await noSidewaysScroll(page);
  await page.goto("/regions.html");
  await expect(page.locator('#board .regions-cell[aria-label*="入力済み"]')).not.toHaveCount(0);
  expect(errors).toEqual([]);
});
