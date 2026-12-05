import { Component, input } from "@angular/core";

/** <sb-input-group> <sb-input-group-addon>…</sb-input-group-addon> <input sbInput> </sb-input-group> */
@Component({ selector: "sb-input-group", host: { class: "input-group", role: "group", "data-slot": "input-group" }, template: "<ng-content />" })
export class SbInputGroup {}

/** Inline addons sit where you place them (before or after the input). */
@Component({
  selector: "sb-input-group-addon",
  host: {
    class: "input-group-text",
    "data-slot": "input-group-addon",
    "[attr.data-align]": "align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[class.input-group-text-block-start]": "align() === 'block-start'",
    "[class.input-group-text-block-end]": "align() === 'block-end'",
  },
  template: "<ng-content />",
})
export class SbInputGroupAddon {
  readonly align = input<"inline-start" | "inline-end" | "block-start" | "block-end">("inline-start");
}

export const SbInputGroupImports = [SbInputGroup, SbInputGroupAddon] as const;
