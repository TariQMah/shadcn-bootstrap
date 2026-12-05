import { Directive } from "@angular/core";

/** <textarea sbTextarea>. Works with ngModel and reactive forms like any native textarea. */
@Directive({ selector: "textarea[sbTextarea]", host: { class: "form-control", "data-slot": "textarea" } })
export class SbTextarea {}
