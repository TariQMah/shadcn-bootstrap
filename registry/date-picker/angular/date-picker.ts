import { Component, Directive, booleanAttribute, computed, input, linkedSignal, numberAttribute } from "@angular/core";

export type DatePickerMode = "single" | "multiple" | "range";

const selectionMode = (mode: DatePickerMode) =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";

function formatSelected(dates: string[] | undefined, placeholder: string) {
  if (!dates?.length) return placeholder;
  if (dates.length === 1) return dates[0];
  return dates.join(" - ");
}

const datePickerHost = {
  "data-bs-toggle": "datepicker",
  "[attr.data-bs-selection-mode]": "mode() === 'single' ? null : selectionMode(mode())",
  "[attr.data-bs-selected-dates]": "selectedDatesJson()",
  "[attr.data-bs-date-min]": "dateMin() || null",
  "[attr.data-bs-date-max]": "dateMax() || null",
  "[attr.data-bs-first-weekday]": "firstWeekday() == null ? null : firstWeekday()",
  "[attr.data-bs-locale]": "locale() || null",
  "[attr.data-bs-display-months-count]": "numberOfMonths() > 1 ? numberOfMonths() : null",
};

/**
 * <input sbDatePicker placeholder="Pick a date" />
 *
 * Text input trigger. Opens Bootstrap's Datepicker popup on focus.
 */
@Directive({
  selector: "input[sbDatePicker]",
  host: {
    ...datePickerHost,
    type: "text",
    class: "form-control date-picker",
    "data-slot": "date-picker",
    autocomplete: "off",
    "[attr.placeholder]": "placeholder()",
  },
})
export class SbDatePicker {
  readonly mode = input<DatePickerMode>("single");
  readonly defaultSelected = input<string[]>();
  readonly dateMin = input<string>();
  readonly dateMax = input<string>();
  readonly firstWeekday = input<number | undefined, number | string | null | undefined>(undefined, {
    transform: (value) => (value == null || value === "" ? undefined : Number(value)),
  });
  readonly locale = input<string>();
  readonly numberOfMonths = input(1, { transform: numberAttribute });
  readonly placeholder = input("Pick a date");

  protected readonly selectionMode = selectionMode;
  protected readonly selectedDatesJson = () => {
    const dates = this.defaultSelected();
    return dates?.length ? JSON.stringify(dates) : null;
  };
}

/**
 * <button sbDatePickerTrigger mode="range" placeholder="Pick a date"></button>
 *
 * Outline button trigger with a calendar icon and `[data-bs-datepicker-display]` label.
 */
@Component({
  selector: "button[sbDatePickerTrigger]",
  host: {
    ...datePickerHost,
    type: "button",
    class: "btn btn-outline date-picker-trigger",
    "aria-haspopup": "dialog",
    "data-slot": "date-picker-trigger",
    "[disabled]": "disabled() || null",
    "(change.bs.datepicker)": "onChange($event)",
  },
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
    <span data-bs-datepicker-display [attr.data-empty]="empty() ? 'true' : null">{{ label() }}</span>
  `,
})
export class SbDatePickerTrigger {
  readonly mode = input<DatePickerMode>("single");
  readonly defaultSelected = input<string[]>();
  readonly dateMin = input<string>();
  readonly dateMax = input<string>();
  readonly firstWeekday = input<number | undefined, number | string | null | undefined>(undefined, {
    transform: (value) => (value == null || value === "" ? undefined : Number(value)),
  });
  readonly locale = input<string>();
  readonly numberOfMonths = input(1, { transform: numberAttribute });
  readonly placeholder = input("Pick a date");
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly selectionMode = selectionMode;
  protected readonly selectedDatesJson = () => {
    const dates = this.defaultSelected();
    return dates?.length ? JSON.stringify(dates) : null;
  };
  // Bootstrap only rewrites the display's text after a pick, so track emptiness from its change event.
  protected readonly empty = linkedSignal(() => !this.defaultSelected()?.length);
  protected readonly label = computed(() => formatSelected(this.defaultSelected(), this.placeholder()));

  protected onChange(event: Event) {
    this.empty.set(!(event as Event & { dates?: string[] }).dates?.length);
  }
}

export const SbDatePickerImports = [SbDatePicker, SbDatePickerTrigger] as const;
