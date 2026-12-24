// Makes one of the twelve puzzles that have a player of their own and mounts it, with the arguments the panel writes as
// code. The panel's picture and the embed page both draw with it.
import { PLAYERS } from "./snippets.js";

export async function mountPuzzle(host, at) {
  const { name, call } = PLAYERS[at.puzzle];
  // Named in variables, so a bundler leaves both to be fetched when a puzzle is first chosen.
  const files = [`./dist/${at.puzzle}-entry.js`, `./dist/${at.puzzle}-play-entry.js`];
  const [rules, play] = await Promise.all(files.map((file) => import(file)));
  // The written arguments, with the quotes of a written level taken off.
  const given = call(at).map((value) => (typeof value === "string" ? value.replaceAll('"', "") : value));
  // The players read their own ink and paper, which are dark on light unless a page sets them: set them from the page's.
  for (const family of ["ka", "ks", "kz", "sl"]) {
    host.style.setProperty(`--${family}-ink`, "var(--ink, CanvasText)");
    host.style.setProperty(`--${family}-surface`, "var(--surface, Canvas)");
  }
  return play[`mount${name}`](host, { board: rules[`generate${name}`](...given), language: at.lang });
}
