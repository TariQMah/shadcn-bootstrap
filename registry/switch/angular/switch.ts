import { Component, booleanAttribute, input, model } from "@angular/core";

/** <sb-switch inputId="airplane" [(checked)]="airplane" /> */
@Component({
  selector: "sb-switch",
  host: {
    class: "switch",
    "data-slot": "switch",
    "[class.switch-sm]": "size() === 'sm'",
    "[class.switch-lg]": "size() === 'lg'",
    // The aria-* inputs belong to the inner <input>, not the host.
    "[attr.aria-label]": "null",
    "[attr.aria-describedby]": "null",
    "[attr.aria-invalid]": "null",
  },
  template: `<input
    type="checkbox"
    role="switch"
    [attr.id]="inputId()"
    [attr.name]="name()"
    [attr.value]="value()"
    [attr.aria-label]="ariaLabel()"
    [attr.aria-describedby]="ariaDescribedby()"
    [attr.aria-invalid]="ariaInvalid()"
    [checked]="checked()"
    [disabled]="disabled()"
    [required]="required()"
    (change)="checked.set($any($event.target).checked)"
  />`,
})
export class SbSwitch {
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly size = input<"sm" | "default" | "lg">("default");
  /** id for the inner <input>, so <label for> can point at it. */
  readonly inputId = input<string>();
  readonly name = input<string>();
  readonly value = input<string>();
  readonly ariaLabel = input<string>(undefined, { alias: "aria-label" });
  readonly ariaDescribedby = input<string>(undefined, { alias: "aria-describedby" });
  readonly ariaInvalid = input<boolean | "true" | "false">(undefined, { alias: "aria-invalid" });
}
