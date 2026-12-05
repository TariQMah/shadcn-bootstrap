import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, inject, input } from "@angular/core";
import type { Combobox } from "bootstrap";
import {
  SbSelect,
  SbSelectGroup,
  SbSelectItem,
  SbSelectLabel,
  SbSelectSeparator,
  SbSelectValue,
} from "./select";

/**
 * shadcn's combobox pattern on Bootstrap's searchable combobox. `<sb-combobox>` is Select's root
 * (SbSelect matches both tags), so value, name and the options are Select's.
 *
 * <sb-combobox [(value)]="framework">
 *   <button sbComboboxTrigger style="width: 200px"><span sbSelectValue placeholder="Select framework..."></span></button>
 *   <div sbComboboxContent>
 *     <sb-combobox-input placeholder="Search framework..." />
 *     <div sbComboboxEmpty>No framework found.</div>
 *     <div sbComboboxList aria-label="Frameworks">
 *       <button sbSelectItem value="next.js">Next.js</button>
 *     </div>
 *   </div>
 * </sb-combobox>
 */
@Component({
  selector: "button[sbComboboxTrigger]",
  host: {
    type: "button",
    class: "btn btn-outline combobox-toggle combobox-trigger",
    "data-slot": "combobox-trigger",
    "data-bs-toggle": "combobox",
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-expanded": "false",
    "[attr.aria-controls]": "select?.contentId",
    "[class.btn-sm]": "size() === 'sm'",
    "[disabled]": "disabled() || !!select?.disabled()",
  },
  template: `<ng-content />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>`,
})
export class SbComboboxTrigger {
  readonly size = input<"sm" | "default">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly select = inject(SbSelect, { optional: true });
}

@Directive({
  selector: "[sbComboboxContent]",
  host: { class: "menu select-content combobox-content", "data-slot": "combobox-content" },
})
export class SbComboboxContent {}

/**
 * The search field: <sb-combobox-input placeholder="Search framework..." />. The element is the
 * wrapper (search icon + native input), so the input's attributes come in as inputs: id, name,
 * placeholder, disabled, required, ariaLabel, ariaDescribedby, ariaInvalid. Without an ariaLabel,
 * the placeholder labels it.
 *
 * <sb-combobox-input id="framework-search" placeholder="Search framework..." ariaLabel="Search framework" />
 */
@Component({
  selector: "sb-combobox-input",
  host: { class: "combobox-search", "data-slot": "combobox-input-wrapper" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <input
      type="text"
      autocomplete="off"
      data-slot="combobox-input"
      class="combobox-search-input"
      [attr.id]="id() || null"
      [attr.name]="name() || null"
      [attr.placeholder]="placeholder()"
      [attr.aria-label]="ariaLabel() ?? placeholder()"
      [attr.aria-describedby]="ariaDescribedby() || null"
      [attr.aria-invalid]="ariaInvalid() || null"
      [disabled]="disabled()"
      [required]="required()"
    />`,
})
export class SbComboboxInput {
  readonly id = input<string>();
  readonly name = input<string>();
  readonly placeholder = input<string>();
  readonly ariaLabel = input<string>();
  readonly ariaDescribedby = input<string>();
  readonly ariaInvalid = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
}

/** Shown by Bootstrap when the search matches nothing. */
@Directive({
  selector: "[sbComboboxEmpty]",
  host: { class: "combobox-no-results d-none", "data-slot": "combobox-empty" },
})
export class SbComboboxEmpty {}

@Directive({
  selector: "[sbComboboxList]",
  host: { class: "combobox-list", "data-slot": "combobox-list", role: "listbox", "[attr.id]": "select?.contentId" },
})
export class SbComboboxList {
  protected readonly select = inject(SbSelect, { optional: true });
}

/**
 * Alpha 2 editable / multiple field (replaces Chip input). Follow it with the option list;
 * Bootstrap renders the selected options as chips.
 *
 * <sb-combobox-control name="topics" multiple allowCustom>
 *   <input sbComboboxControlInput placeholder="Add a topic" />
 * </sb-combobox-control>
 * <div sbComboboxControlList aria-label="Suggested topics">
 *   <button sbComboboxControlItem value="design" selected>Design</button>
 * </div>
 */
@Component({
  selector: "sb-combobox-control",
  host: {
    class: "combobox-control",
    "data-slot": "combobox-control",
    "data-bs-toggle": "combobox",
    "[attr.data-bs-name]": "name() || null",
    "[attr.data-bs-multiple]": "multiple() ? 'true' : null",
    "[attr.data-bs-allow-custom]": "allowCustom() ? 'true' : null",
  },
  template: "<ng-content />",
})
export class SbComboboxControl {
  readonly name = input<string>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly allowCustom = input(false, { transform: booleanAttribute });

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: Combobox | undefined;
    let destroyed = false;
    // Bootstrap only sets up the comboboxes that exist when the page loads, or on a click. Start
    // it here so the chips, the form field and the keyboard work in a control rendered later.
    afterNextRender(async () => {
      const { Combobox } = await import("bootstrap");
      if (!destroyed) instance = Combobox.getOrCreateInstance(el);
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

/** Ghost editor inside sb-combobox-control. */
@Directive({
  selector: "input[sbComboboxControlInput]",
  host: { class: "form-ghost combobox-input", "data-slot": "combobox-control-input", type: "text", autocomplete: "off" },
})
export class SbComboboxControlInput {}

/** The options of an sb-combobox-control. Place it right after the control: Bootstrap pairs the two. */
@Directive({
  selector: "[sbComboboxControlList]",
  host: { class: "menu", "data-slot": "combobox-control-list", role: "listbox" },
})
export class SbComboboxControlList {}

/** One option. `selected` marks a value chosen from the start. */
@Directive({
  selector: "button[sbComboboxControlItem]",
  host: {
    type: "button",
    class: "menu-item",
    "data-slot": "combobox-control-item",
    role: "option",
    "[attr.data-bs-value]": "value()",
    "[class.selected]": "selected()",
    "[attr.aria-selected]": "selected()",
  },
})
export class SbComboboxControlItem {
  readonly value = input.required<string>();
  readonly selected = input(false, { transform: booleanAttribute });
}

export const SbComboboxImports = [
  SbSelect,
  SbComboboxTrigger,
  SbSelectValue,
  SbComboboxContent,
  SbComboboxInput,
  SbComboboxEmpty,
  SbComboboxList,
  SbComboboxControl,
  SbComboboxControlInput,
  SbComboboxControlList,
  SbComboboxControlItem,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectItem,
  SbSelectSeparator,
] as const;
