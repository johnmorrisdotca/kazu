import process from "node:process";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serve } from "./demo.mjs";

const views = [
  {
    name: "number-puzzle",
    path: "/?kind=number-place&size=6&level=easy&seed=42",
    ready: '#board[data-ready="true"] svg',
  },
  { name: "akari", path: "/akari.html?seed=42", ready: "#board svg" },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage kazu-board svg" },
  { name: "documentation", path: "/docs/index.html", ready: "main h1" },
];
const standalone = [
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

for (const { name, path, ready } of views) {
  test(`${name} matches its reference on desktop`, async ({ page }, { project }) => {
    test.skip(
      project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "arm64",
      "reference images are Linux ARM64 Chromium",
    );
    await page.setViewportSize({ width: 1280, height: 1440 });
    await page.emulateMedia({ colorScheme: "light" });
    await page.clock.setFixedTime(new Date("2026-10-09T00:00:00Z"));
    await serve(page);
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    if (name === "akari") await expect(page.locator("#clock")).toHaveText("Time 0:00");
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}

for (const { name, path, ready } of [
  ...views,
  ...standalone.map((name) => ({ name, path: `/${name}.html?seed=42`, ready: "#board button" })),
  { name: "native embed", path: "/embed/?grid=4&seed=42&clock=off", ready: "kazu-board svg" },
]) {
  for (const colorScheme of ["light", "dark"]) {
    test(`${name} passes axe in ${colorScheme} mode`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desk", "each view is audited once per theme");
      await serve(page);
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await expect(page.locator(ready).first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).analyze();
      const findings = violations.map(({ id, nodes }) => ({
        id,
        count: nodes.length,
        examples: nodes.slice(0, 3).map(({ target, failureSummary }) => ({ target, failureSummary })),
      }));
      if (violations.length > 0) {
        await testInfo.attach("axe violations", {
          body: JSON.stringify(violations, null, 2),
          contentType: "application/json",
        });
      }
      expect(findings).toEqual([]);
    });
  }
}
