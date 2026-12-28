// The page header and credits, the embed page's credit line and "Put it in your page", as a person meets them.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

async function open(page, address) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await serve(page);
  await page.goto(address);
  return errors;
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const settled = (page) =>
  page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.then(() => undefined))));
const panelOf = (page) => page.getByTestId("embed-panel");
const PLAYERS = [
  "akari",
  "cross-sums",
  "heyawake",
  "hitori",
  "juosan",
  "loop",
  "masyu",
  "nurikabe",
  "regions",
  "ripple",
  "shikaku",
  "yajilin",
];

test("the page says what it is, names the chosen puzzle and has a credit line", async ({ page }) => {
  const errors = await open(page, "/?lang=en&seed=42");
  const header = page.locator("header .intro");
  await expect(header.locator("h1")).toHaveText("Kazu 数");
  await expect(header.locator(".slogan")).toHaveText("Sudoku and its number-puzzle cousins.");
  await expect(header).toContainText("Sudoku and grid number puzzles, each with exactly one answer.");
  await expect(page.locator("#puzzle-title")).toHaveText("Sudoku");
  await page.getByTestId("kinds").locator('[data-value="towers"]').click();
  await expect(page.locator("#puzzle-title")).toHaveText("Skyscrapers");
  await expect(page.locator("footer.fam-foot")).toContainText("no published puzzle grids are used");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("Put it in your page: the choices reach the code, the picture and the embed page", async ({ page }) => {
  const errors = await open(page, "/?lang=en&seed=42");
  await page.locator("[data-family-tabs] #tab-use").click();
  const panel = panelOf(page);
  await panel.scrollIntoViewIfNeeded();
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('kind="number-place"');
  await expect(panel.locator("kazu-board svg.kazu")).toBeVisible();
  await page.locator("[data-family-tabs] #tab-play").click();
  await page.getByTestId("kinds").locator('[data-value="towers"]').click();
  await page.locator("[data-family-tabs] #tab-use").click();
  await expect(code).toContainText('kind="towers"');
  // The picture is drawn when it comes into view, and choosing a puzzle above took the page back up.
  await panel.locator('[part="preview"]').scrollIntoViewIfNeeded();
  await expect(panel.locator('kazu-board svg.kazu[data-kind="towers"]')).toBeVisible();
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(code).toContainText("embed/?kind=towers");
  await expect(panel.frameLocator("iframe").locator("kazu-board svg.kazu")).toBeVisible();
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("Put it in your page works for each of the twelve puzzles with a player", async ({ page }) => {
  test.setTimeout(180_000);
  const errors = await open(page, "/?lang=en&seed=42");
  await page.locator("[data-family-tabs] #tab-use").click();
  const panel = panelOf(page);
  await panel.scrollIntoViewIfNeeded();
  const code = panel.locator('[part="code"]');
  for (const puzzle of PLAYERS) {
    await panel.locator(`[part="item"][data-id="${puzzle}"]`).click();
    await expect(code, puzzle).toContainText(`${puzzle}-play-entry.js`);
    await panel.locator('[part="preview"]').scrollIntoViewIfNeeded();
    await expect(panel.locator('[part="preview"] button').first(), puzzle).toBeVisible();
  }
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("a puzzle's own page starts the panel with that puzzle", async ({ page }) => {
  const errors = await open(page, "/shikaku.html?lang=en&seed=42");
  const panel = panelOf(page);
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.locator('[part="code"]')).toContainText("mountShikaku");
  await expect(page.locator("header h1")).toHaveText("Kazu 数");
  await expect(page.locator("kazoku-page-header")).toContainText("Shikaku");
  await expect(page.locator("footer.fam-foot")).toContainText("no published puzzle grids are used");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

// The embed page in a frame of the size the panel's code gives it: everything it draws is inside the frame.
async function fits(page, address, size, height) {
  await page.setViewportSize({ width: size, height });
  await page.goto(address);
  await expect(page.locator("kazoku-page-credits")).toBeVisible();
  await expect(page.locator("#puzzle button, kazu-board svg.kazu").first()).toBeVisible();
  await settled(page);
  return page.evaluate(() => {
    const inner = document.querySelector("#puzzle") ?? document.querySelector("kazu-board");
    const credits = document.querySelector("kazoku-page-credits");
    return {
      over: inner.scrollHeight - inner.clientHeight,
      top: Math.round(Math.min(0, inner.getBoundingClientRect().top)),
      below: Math.round(Math.max(0, credits.getBoundingClientRect().bottom - innerHeight)),
    };
  });
}

test("the embed page draws what its address says, with the credit line, and fits its frame", async ({ page }) => {
  test.setTimeout(180_000);
  const errors = await open(page, "/embed/?kind=towers&grid=5&seed=42&width=320&lang=ja");
  await expect(page.locator('kazu-board svg.kazu[data-kind="towers"]')).toBeVisible();
  await expect(page.locator("kazoku-page-credits")).toContainText("Kazu パッケージ");
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id)).toEqual([]);
  const clipped = [];
  for (const width of [320, 480]) {
    const { frameHeight, embedAddress, puzzleOf } = await import("../demo/snippets.js");
    for (const puzzle of ["number-place", "sum-cages", "towers", ...PLAYERS]) {
      const choices = { puzzle, grid: puzzleOf(puzzle).usual, level: "medium", seed: 2026, size: width, lang: "en" };
      const found = await fits(page, `/${embedAddress(choices, "")}`, width, frameHeight(choices));
      if (found.over > 1 || found.top < 0 || found.below > 0)
        clipped.push(`${puzzle} ${width}: ${JSON.stringify(found)}`);
    }
  }
  expect(clipped).toEqual([]);
  expect(errors).toEqual([]);
});
