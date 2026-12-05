import { Directive, booleanAttribute, input } from "@angular/core";

/** <input type="checkbox" sbCheckbox>. Works with ngModel and reactive forms like any native checkbox. */
@Directive({
  selector: "input[type=checkbox][sbCheckbox]",
  host: { class: "check", "data-slot": "checkbox", "[indeterminate]": "indeterminate()" },
})
export class SbCheckbox {
  /** Shows the "mixed" state. */
  readonly indeterminate = input(false, { transform: booleanAttribute });
}
