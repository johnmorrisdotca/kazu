/** Scoped native Regions board and player CSS.
 *
 * @example
 * ```ts
 * import { REGIONS_PLAY_STYLE } from "@johnmorrisdotca/kazu/regions/play";
 *
 * console.log(REGIONS_PLAY_STYLE.length);
 * ```
 */
export const REGIONS_PLAY_STYLE = `
.regions-play{font:1rem/1.45 system-ui,sans-serif;color:var(--kz-ink,#202521);max-width:58rem;margin:auto}
.regions-status{min-height:1.5em;text-align:center;font-weight:600}
.regions-board{width:min(100%,42rem);margin:1rem auto}
.regions-drawing{position:relative}
.regions-cells{position:absolute;inset:0;display:grid;grid-template-rows:repeat(var(--regions-height),1fr)}
.regions-cells>[role="row"]{display:grid;grid-template-columns:repeat(var(--regions-width),1fr);min-height:0}
.regions-cell{min-width:0;min-height:0;border:0;background:transparent;color:transparent;cursor:pointer}
.regions-cell:focus-visible{outline:3px solid #b5963d;outline-offset:-3px}
.regions-controls{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.5rem;margin:1rem auto}
.regions-controls button,.regions-controls select{font:inherit;min-height:2.75rem;padding:.45rem .8rem;border:1px solid var(--kz-grid,#cfc6b2);border-radius:.55rem;background:var(--kz-paper,#fbf8f1);color:inherit}
.regions-number-label{display:flex;align-items:center;gap:.45rem}
@media(max-width:700px){.regions-controls{gap:.35rem}.regions-controls button{flex:1 1 28%}}
:where(.regions-play) :where(button,select,summary,label,input[type=range],input[type=checkbox],input[type=radio],[role=button],[role=tab]){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
`;
