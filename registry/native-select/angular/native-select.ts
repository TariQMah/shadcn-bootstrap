import { Directive, input } from "@angular/core";

/**
 * <select sbNativeSelect controlSize="sm">. Works with ngModel and reactive forms like any
 * native select. (`controlSize`, not `size`: `size` is the native list-box row count.)
 */
@Directive({
  selector: "select[sbNativeSelect]",
  host: {
    class: "form-control",
    "data-slot": "native-select",
    "[attr.data-size]": "controlSize()",
    "[class.form-control-sm]": "controlSize() === 'sm'",
  },
})
export class SbNativeSelect {
  readonly controlSize = input<"sm" | "default">("default");
}
