import { Component, booleanAttribute, input } from "@angular/core";

/** <sb-separator /> or <sb-separator orientation="vertical" [decorative]="false" /> */
@Component({
  selector: "sb-separator",
  host: {
    "data-slot": "separator",
    "[attr.data-orientation]": "orientation()",
    "[attr.role]": "decorative() ? 'none' : 'separator'",
    "[attr.aria-orientation]": "!decorative() && orientation() === 'vertical' ? 'vertical' : null",
    "[class]": "orientation() === 'vertical' ? 'vr' : 'separator'",
  },
  template: "",
})
export class SbSeparator {
  readonly orientation = input<"horizontal" | "vertical">("horizontal");
  /** Purely visual (role="none", the default) or a semantic separator (role="separator"). */
  readonly decorative = input(true, { transform: booleanAttribute });
}
