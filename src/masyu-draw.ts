import type { MasyuBoard, MasyuDrawOptions } from "./masyu.types.ts";
import { isMasyuBoard, masyuNeighbors } from "./masyu-board.ts";
import { MASYU_STRINGS } from "./masyu-strings.ts";

/** Render the Masyu board and supplied current state as native SVG text.
 *
 * @param board - The valid native board with its printed clues and dimensions.
 * @param options - Solution/node limits or native SVG choices specified by the signature.
 * @returns Render the Masyu board and supplied current state as native SVG text.
 * @example
 * ```ts
 * import type { MasyuBoard } from "@johnmorrisdotca/kazu/masyu";
 * import { drawMasyu } from "@johnmorrisdotca/kazu/masyu/draw";
 *
 * const masyuBoard: MasyuBoard = {"width":5,"height":5,"pearls":[2,1,0,1,2,1,0,0,0,1,2,1,0,1,2,0,0,0,0,0,0,0,0,0,0]};
 * console.log(drawMasyu(masyuBoard).startsWith("<svg"));
 * ```
 */
export function drawMasyu(board: MasyuBoard, options: MasyuDrawOptions = {}): string {
  if (!isMasyuBoard(board)) throw new RangeError("Invalid Masyu board");
  const words = MASYU_STRINGS[options.language ?? "en"];
  const step = 52;
  const pad = 14;
  const palette = {
    ivory: ["var(--kz-paper,#fbf8f1)", "var(--kz-ink,#1f2320)", "var(--kz-grid,#cfc6b2)"],
    wood: ["#e5cda6", "#493e2f", "#bca582"],
    slate: ["#262a27", "#ece8dc", "#454a44"],
  };
  const [paper, ink, grid] = palette[options.material ?? "ivory"];
  const edges = new Set(options.edges ?? []);
  const parts: string[] = [];
  for (let cell = 0; cell < board.pearls.length; cell += 1) {
    const x = pad + (cell % board.width) * step;
    const y = pad + Math.floor(cell / board.width) * step;
    const active = options.selected === cell;
    parts.push(
      `<rect x="${x - step / 2}" y="${y - step / 2}" width="${step}" height="${step}" fill="${active ? ink : "transparent"}" fill-opacity="${active ? ".08" : "1"}"/>`,
    );
    for (const next of masyuNeighbors(board, cell))
      if (cell < next.cell && edges.has(next.edge)) {
        const nx = pad + (next.cell % board.width) * step;
        const ny = pad + Math.floor(next.cell / board.width) * step;
        parts.push(
          `<line x1="${x}" y1="${y}" x2="${nx}" y2="${ny}" stroke="${options.errors?.includes(cell) ? "var(--kz-bad,#b5452c)" : ink}" stroke-width="5" stroke-linecap="round"/>`,
        );
      }
  }
  for (let cell = 0; cell < board.pearls.length; cell += 1) {
    const pearl = board.pearls[cell];
    if (!pearl) continue;
    const x = pad + (cell % board.width) * step;
    const y = pad + Math.floor(cell / board.width) * step;
    const radius = options.pieces === "tiles" ? 12 : 10;
    parts.push(
      `<circle cx="${x}" cy="${y}" r="${radius}" fill="${pearl === 1 ? paper : ink}" stroke="${ink}" stroke-width="3"><title>${words.pearl[pearl]}</title></circle>`,
    );
  }
  for (let y = 0; y < board.height; y += 1)
    for (let x = 0; x < board.width; x += 1) {
      parts.push(`<circle cx="${pad + x * step}" cy="${pad + y * step}" r="2" fill="${grid}"/>`);
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pad * 2 + (board.width - 1) * step} ${pad * 2 + (board.height - 1) * step}" role="img" aria-label="${words.title}" style="display:block;width:100%;height:auto;background:${paper}">${parts.join("")}</svg>`;
}
