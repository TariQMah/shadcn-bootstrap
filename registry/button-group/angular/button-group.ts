import { Component, input } from "@angular/core";

/** <sb-button-group orientation="vertical"> <button sbButton variant="outline">…</button> </sb-button-group> */
@Component({
  selector: "sb-button-group",
  host: {
    role: "group",
    "data-slot": "button-group",
    "[attr.data-orientation]": "orientation()",
    "[class.btn-group]": "orientation() !== 'vertical'",
    "[class.btn-group-vertical]": "orientation() === 'vertical'",
  },
  template: "<ng-content />",
})
export class SbButtonGroup {
  readonly orientation = input<"horizontal" | "vertical">("horizontal");
}

@Component({
  selector: "sb-button-group-separator",
  host: { class: "btn-group-separator", role: "separator", "data-slot": "button-group-separator", "[attr.aria-orientation]": "orientation()" },
  template: "",
})
export class SbButtonGroupSeparator {
  readonly orientation = input<"horizontal" | "vertical">("vertical");
}

@Component({ selector: "sb-button-group-text", host: { class: "btn-group-text", "data-slot": "button-group-text" }, template: "<ng-content />" })
export class SbButtonGroupText {}

export const SbButtonGroupImports = [SbButtonGroup, SbButtonGroupSeparator, SbButtonGroupText] as const;
