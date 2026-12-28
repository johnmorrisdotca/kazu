// What every demo test starts from: the built demo in `site/`, served through route interception, a bare page holding
// only the element, the puzzles as the package makes them, and the helpers a test plays with.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".mjs": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

/** Serve `site/` at the Playwright base URL without a listening server. */
export async function serve(page) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:demo` does)");
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
  // Use the local thumbnail for the family's lazy images during offline tests.
  await page.route("https://johnmorrisdotca.github.io/kazoku-ui/cards/**", (route) =>
    route.fulfill({ path: join(site, "thumbnail.png") }),
  );
}

/** Collect anything the page complains of. */
function listen(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  return errors;
}

export const at = (id) => `[data-testid="${id}"]`;
export const grid = (page) => page.locator(`${at("board")} svg.kazu`);
export const cell = (page, index) => page.locator(`${at("board")} .kz-hit[data-cell="${index}"]`);

/** Open the demo with a query and wait until its board is drawn; returns what the page complains of. */
export async function open(page, query = "") {
  const errors = listen(page);
  await serve(page);
  await page.goto(`/${query}`);
  await page.waitForSelector(`${at("board")}[data-ready="true"] svg.kazu`);
  return errors;
}

/** A page holding only what is given, with the element defined from the built package. */
export async function bare(page, html, { lang = "en" } = {}) {
  const errors = listen(page);
  await serve(page);
  await page.route("/bare.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:12px;background:#2f5d4a;color:#fff;font-family:system-ui}</style></head><body>${html}<script type="module">import "./dist/element-define.js";</script></body></html>`,
    }),
  );
  await page.goto("/bare.html");
  await page.waitForFunction(() => customElements.get("kazu-board") !== undefined);
  return errors;
}

/** Nothing the demo drew sits beyond the page's own width. */
export async function noSidewaysScroll(page) {
  const [scroll, client] = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  expect(scroll).toBeLessThanOrEqual(client);
}

/** Choose the page's language with the button that stands beside Menu. */
export async function speak(page, lang) {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`kazoku-language-picker button[data-v="${lang}"]`).click();
  await page.keyboard.press("Escape");
}

/** Turn the help lines on or off, from Menu. */
export async function helpSwitch(page) {
  await page.locator("header kazoku-menu.fam-menu button.opener").click();
  await page.locator("header kazoku-menu.fam-menu [data-help-switch]").click();
  await page.keyboard.press("Escape");
}

/** Tap, as a finger would where the page is touched and as a mouse where it is not. */
export async function tap(page, selector, testInfo) {
  const target = typeof selector === "string" ? page.locator(selector).first() : selector;
  await target.scrollIntoViewIfNeeded();
  if (testInfo.project.use.hasTouch === true) await target.tap();
  else await target.click();
}
