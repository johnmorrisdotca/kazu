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
  return play[`mount${name}`](host, { board: rules[`generate${name}`](...given), language: at.lang });
}
