import { expect, test } from "@playwright/test";
import { serve, speak } from "./demo.mjs";

test("the shared number-puzzle builder covers options, adjusts incompatible grids and writes host formats", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage kazu-board svg")).toBeVisible();
  const panel = page.getByTestId("bld-embed");
  const tabs = panel.getByRole("tab");
  const formats = {
    "Custom element": '<script type="module" src=',
    iframe: "<iframe src=",
    "ES module": 'document.createElement("kazu-board")',
    "React 19": "export function Example()",
    Vue: "<script setup>",
    Svelte: "<script>\n  import ",
    Angular: "@Component({",
    "Plain HTML": '<script type="module" src=',
    "iframe URL": /^https:\/\/johnmorrisdotca\.github\.io\/kazu\/embed\/\?/,
  };
  await expect(tabs).toHaveCount(9);
  await expect(tabs).toHaveText(Object.keys(formats));
  await expect(panel.getByRole("button")).toHaveCount(3);
  for (const name of ["Copy code", "Copy a link to this puzzle", "Start again"])
    await expect(panel.getByRole("button", { name, exact: true })).toBeVisible();
  await expect(panel.locator('[part="note"]')).toHaveText(
    "Only choices that differ from the defaults are included in the code.",
  );
  await expect(panel.locator('[part="credits"]')).toContainText("MIT");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?.*seed=1/);
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(18);
  await expect(page.locator("#opt-kind button")).toHaveCount(6);
  for (const [name, snippet] of Object.entries(formats)) {
    const tab = panel.getByRole("tab", { name, exact: true });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(panel.locator('[part="code"]')).toContainText(snippet);
  }
  await page
    .locator("#bld-groups details")
    .first()
    .evaluate((details) => {
      details.open = true;
    });
  await page.locator('#opt-kind [data-value="towers"]').click();
  await expect(page.locator("#opt-grid")).toHaveValue("5");
  await expect(page.locator("#bld-stage kazu-board svg")).toHaveAttribute("data-kind", "towers");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /kind=towers&grid=5/);
  await expect(panel.locator('[part="code"]')).toContainText("kind=towers");
  await speak(page, "ja");
  await expect(page.locator("#bld-maker-says")).toContainText("パズル");
  await expect(tabs).toHaveText([
    "カスタム要素",
    "iframe",
    "ESモジュール",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "HTML",
    "iframe URL",
  ]);
  await expect(panel.locator('[part="note"]')).toHaveText("初期値と異なる選択だけがコードに含まれます。");
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("ライセンス");
  await page.locator('#opt-lang [data-value=""]').click();
  await expect(page.locator('#bld-stage [data-action="hint"]')).toHaveText("ヒント");
  const address = "embed/?kind=towers&grid=5&seed=1&lang=ja";
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", address);
  await expect(panel.locator('[part="code"]')).toHaveText(`https://johnmorrisdotca.github.io/kazu/${address}`);
  await panel.getByTestId("bld-reset").click();
  await expect(page.locator("#bld-stage kazu-board svg")).toHaveAttribute("data-kind", "number-place");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("a UTC daily date repeats its puzzle and old numeric sizes still select a grid", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?kind=number-place&grid=4&daily=2026-10-09&size=small&clock=off");
  const board = page.locator("kazu-board");
  await expect(board.locator("svg")).toBeVisible();
  await expect(board).toHaveAttribute("data-day", "2026-10-09");
  const before = await board.evaluate((element) => ({
    givens: element.game.givens,
    seed: element.detail.seed,
    width: element.style.width,
  }));
  expect(before.width).toBe("320px");
  await page.reload();
  await expect(board.locator("svg")).toBeVisible();
  expect(await board.evaluate((element) => element.game.givens)).toBe(before.givens);
  await page.goto("/embed/?kind=towers&size=5&seed=7");
  await expect(board.locator("svg")).toBeVisible();
  expect(await board.evaluate((element) => element.game.size)).toBe(5);
});

test("off aliases and reflected properties preserve methods and callbacks", async ({ page }) => {
  await serve(page);
  const label = '<img src=x onerror="bad">';
  await page.goto(
    `/embed/?grid=4&seed=7&controls=false&clock=no&hints=0&check=false&theme=dark&label=${encodeURIComponent(label)}`,
  );
  const board = page.locator("kazu-board");
  await expect(board.locator("svg")).toBeVisible();
  await expect(board).toHaveAttribute("aria-label", label);
  await expect(board.locator('[data-action="hint"]')).toBeHidden();
  await expect(board.locator('[data-action="check"]')).toBeHidden();
  expect(
    await board.locator("svg").evaluate((svg) => getComputedStyle(svg).getPropertyValue("--kz-paper").trim()),
  ).toBe("#262a27");
  expect(await page.locator("img").count()).toBe(0);
  const value = await board.evaluate(async (element) => {
    const { defineBoard } = await import("../dist/element.js");
    defineBoard("article-numbers");
    defineBoard("article-numbers");
    const game = element.game;
    element.options = {
      onChange: () => {
        window.heardChange = true;
      },
    };
    const preserved = element.game === game;
    element.check = "show";
    const method = typeof element.check;
    const at = element.game.printed.cells.indexOf(0);
    element.select(at);
    element.mount.enter(1);
    return {
      preserved,
      method,
      check: element.getAttribute("check"),
      undo: typeof element.undo,
      detail: typeof element.detail.run,
    };
  });
  expect(value).toEqual({ preserved: true, method: "function", check: "show", undo: "function", detail: "string" });
  expect(await page.evaluate(() => window.heardChange)).toBe(true);
});

test("native changes cross shadow boundaries and iframe messages match JSON-safe detail", async ({ page, baseURL }) => {
  await serve(page);
  const host = new URL(baseURL);
  host.hostname = "host.test";
  await page.route(host.href, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<script>window.messages=[];addEventListener("message",event=>{if(event.origin===${JSON.stringify(baseURL)})messages.push(event.data);});</script><iframe src="${baseURL}/embed/?grid=4&seed=7&clock=off" width="360" height="1000"></iframe>`,
    }),
  );
  await page.goto(host.href);
  const board = page.frameLocator("iframe").locator("kazu-board");
  await expect(board.locator("svg")).toBeVisible();
  await board.evaluate((element) => {
    const at = element.game.printed.cells.indexOf(0);
    element.select(at);
    element.mount.enter(1);
  });
  await expect
    .poll(() => page.evaluate(() => window.messages.some((message) => message.type === "kazu-change")))
    .toBe(true);
  const message = await page.evaluate(() => window.messages.find((made) => made.type === "kazu-change"));
  expect(message.detail).toMatchObject({ kind: "number-place", size: 4, seed: 7 });
  expect(JSON.parse(JSON.stringify(message))).toEqual(message);
  const child = page.frames().find((frame) => frame.url().startsWith(`${baseURL}/embed/`));
  await child.evaluate(() => {
    const host = document.createElement("div");
    document.body.replaceChildren(host);
    const root = host.attachShadow({ mode: "open" });
    window.changeCrossed = false;
    document.addEventListener("kazu-change", () => {
      window.changeCrossed = true;
    });
    const board = document.createElement("kazu-board");
    board.setAttribute("grid", "4");
    board.setAttribute("seed", "7");
    board.setAttribute("clock", "off");
    root.append(board);
  });
  await expect(board.locator("svg")).toBeVisible();
  await board.evaluate((element) => {
    const at = element.game.printed.cells.indexOf(0);
    element.select(at);
    element.mount.enter(1);
  });
  await expect.poll(() => child.evaluate(() => window.changeCrossed)).toBe(true);
});

test("copied iframe code fits a narrow article and invalid parameters are ignored", async ({ page, baseURL }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage kazu-board svg")).toBeVisible();
  const panel = page.getByTestId("bld-embed");
  await panel.getByRole("tab", { name: "iframe", exact: true }).click();
  const code = (await panel.locator('[part="code"]').textContent())
    .replaceAll("https://johnmorrisdotca.github.io/kazu/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  const article = new URL(baseURL);
  article.hostname = "article.test";
  await page.route(article.href, (route) =>
    route.fulfill({ contentType: "text/html", body: `<style>body{margin:0;width:320px}</style>${code}` }),
  );
  await page.goto(article.href);
  await expect(page.frameLocator("iframe").locator("kazu-board svg")).toBeVisible();
  const child = page.frames().find((frame) => frame.url().startsWith(`${baseURL}/embed/`));
  expect(
    await child.evaluate(
      () =>
        document.documentElement.scrollHeight <= window.innerHeight &&
        document.documentElement.scrollWidth <= window.innerWidth &&
        window.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("/embed/?kind=invalid&grid=999&seed=Infinity&daily=2026-02-30&width=Infinity");
  const board = page.locator("kazu-board");
  await expect(board.locator("svg")).toBeVisible();
  await expect(board).toHaveAttribute("grid", "9");
  await expect(board).not.toHaveAttribute("daily", /.*/);
  await expect(board).not.toHaveAttribute("width", /.*/);
});

test("a copied setup keeps a cleared starter seed and a disabled control", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage kazu-board svg")).toBeVisible();
  await page
    .locator("#bld-groups details")
    .first()
    .evaluate((details) => {
      details.open = true;
    });
  await page.locator("#opt-clock").click();
  await page.locator('[data-option="seed"] input[type="number"]').fill("");
  await expect(page.locator("#opt-clock")).toHaveAttribute("aria-pressed", "false");
  const panel = page.getByTestId("bld-embed");
  await panel.getByRole("tab", { name: "React 19" }).click();
  await page.evaluate(() => {
    Object.defineProperty(window.navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copiedText = text;
        },
      },
    });
  });
  await panel.getByTestId("bld-link").click();
  await expect.poll(() => page.evaluate(() => window.copiedText)).toBe(page.url());
  await page.reload();
  await expect(page.locator("#bld-stage kazu-board svg")).toBeVisible();
  await expect(panel.getByRole("tab", { name: "React 19" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#opt-clock")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator('[data-option="seed"] input[type="number"]')).toHaveValue("");
});

test("Copy uses the latest typed choices before the preview debounce finishes", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage kazu-board svg")).toBeVisible();
  await page.evaluate(() => {
    Object.defineProperty(window.navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copiedText = text;
        },
      },
    });
  });
  await page
    .locator("#bld-groups details")
    .first()
    .evaluate((details) => {
      details.open = true;
    });
  await page.locator('[data-option="seed"] input[type="number"]').fill("7");
  const panel = page.getByTestId("bld-embed");
  const copy = panel.locator('[part="copy"]');
  const open = panel.locator('[part="open"]');
  await copy.evaluate((button) => button.click());
  await expect.poll(() => page.evaluate(() => window.copiedText)).toContain('seed="7"');
  const copied = await page.evaluate(() => window.copiedText);
  await page.locator('[data-option="daily"] input').fill("2026-02-30");
  await copy.evaluate((button) => button.click());
  await expect(copy).toBeDisabled();
  await expect(open).toBeHidden();
  await expect(open).not.toHaveAttribute("href", /./);
  await expect(page.locator("#bld-note")).toContainText("UTC date");
  expect(await page.evaluate(() => window.copiedText)).toBe(copied);
  await page.locator('[data-option="daily"] input').fill("");
  await expect(copy).toBeEnabled();
  await expect(open).toBeVisible();
  await expect(open).toHaveAttribute("href", "embed/?kind=number-place&grid=9&seed=7&lang=en");
});
