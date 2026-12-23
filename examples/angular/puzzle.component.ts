import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/kazu/element/define";

@Component({
  selector: "app-puzzle",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kazu-board
    [attr.kind]="board['kind']"
    [attr.grid]="board['grid']"
    [attr.level]="board['level']"
    [attr.seed]="board['seed']"
    [attr.width]="board['width']"
    [attr.lang]="board['lang']"
  ></kazu-board>`,
})
export class PuzzleComponent {
  board = {
    kind: "number-place",
    grid: "9",
    level: "medium",
    seed: "2026",
    width: "480",
    lang: "en",
  };
}
