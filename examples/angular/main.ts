import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { PuzzleComponent } from "./puzzle.component";

void bootstrapApplication(PuzzleComponent, { providers: [provideZonelessChangeDetection()] });
