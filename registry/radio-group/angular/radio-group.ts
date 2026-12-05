import { Directive } from "@angular/core";

/**
 * <div sbRadioGroup aria-label="Plan">
 *   <div class="radio-group-item">
 *     <input type="radio" sbRadioGroupItem name="plan" value="pro" id="pro"> <label for="pro">Pro</label>
 *   </div>
 * </div>
 * Native radios, so ngModel and reactive forms work as usual (give every item the same name).
 * Wrap each radio and its label in a .radio-group-item row (shadcn's `flex items-center gap-3` div).
 */
@Directive({ selector: "[sbRadioGroup]", host: { class: "radio-group", role: "radiogroup", "data-slot": "radio-group" } })
export class SbRadioGroup {}

@Directive({ selector: "input[type=radio][sbRadioGroupItem]", host: { class: "radio", "data-slot": "radio-group-item" } })
export class SbRadioGroupItem {}

export const SbRadioGroupImports = [SbRadioGroup, SbRadioGroupItem] as const;
