import { Directive } from "@angular/core";

/** <kbd sbKbd>⌘</kbd> */
@Directive({ selector: "kbd[sbKbd]", host: { class: "kbd", "data-slot": "kbd" } })
export class SbKbd {}

/** <kbd sbKbdGroup><kbd sbKbd>Ctrl</kbd><span>+</span><kbd sbKbd>B</kbd></kbd> */
@Directive({ selector: "kbd[sbKbdGroup]", host: { class: "kbd-group", "data-slot": "kbd-group" } })
export class SbKbdGroup {}

export const SbKbdImports = [SbKbd, SbKbdGroup] as const;
