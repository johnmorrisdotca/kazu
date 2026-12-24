import { expect, test } from "@playwright/test";
import { noSidewaysScroll, serve, speak } from "./demo.mjs";

test("Loop edges, undo, hints, language and materials", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await serve(page);
  await page.goto("/loop.html?seed=42");
  await expect(page.locator("#board .sl-edge")).toHaveCount(112);
  const edge = page.locator("#board .sl-edge").first();
  await edge.click();
  await expect(edge).toHaveAttribute("aria-pressed", "true");
  await page.locator("#board").getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.locator("#board .sl-edge").first()).toHaveAttribute("aria-pressed", "false");
  await edge.click();
  await page.goto("/loop.html");
  await expect(page.locator("#board .sl-edge.on")).toHaveCount(1);
  await page.locator("#board").getByRole("button", { name: "Hint", exact: true }).click();
  await page.locator("#material").selectOption("slate");
  await speak(page, "ja");
  await expect(page.locator("#board").getByRole("button", { name: "戻す", exact: true })).toBeVisible();
  await noSidewaysScroll(page);
  expect(errors).toEqual([]);
});
