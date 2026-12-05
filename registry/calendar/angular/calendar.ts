import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  numberAttribute,
} from "@angular/core";
import type { Datepicker as BootstrapDatepicker } from "bootstrap";

export type CalendarMode = "single" | "multiple" | "range";

const selectionMode = (mode: CalendarMode) =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";

/**
 * <sb-calendar mode="range" [defaultSelected]="['2026-05-12','2026-05-20']" />
 *
 * shadcn's Calendar on Bootstrap 6's Datepicker inline calendar. Bootstrap draws the
 * grid; this maps inputs to data-bs-* attributes. Listen for `change.bs.datepicker`
 * for selection changes. `selected` / `defaultSelected` are ISO `YYYY-MM-DD` strings.
 */
@Component({
  selector: "sb-calendar",
  host: {
    class: "calendar",
    "data-slot": "calendar",
    "data-bs-toggle": "datepicker",
    "data-bs-inline": "true",
    "[attr.data-bs-selection-mode]": "mode() === 'single' ? null : selectionMode(mode())",
    "[attr.data-bs-selected-dates]": "selectedDatesJson()",
    "[attr.data-bs-display-months-count]": "numberOfMonths() > 1 ? numberOfMonths() : null",
    "[attr.data-bs-date-min]": "dateMin() || null",
    "[attr.data-bs-date-max]": "dateMax() || null",
    "[attr.data-bs-first-weekday]": "firstWeekday() == null ? null : firstWeekday()",
    "[attr.data-bs-locale]": "locale() || null",
  },
  template: "",
})
export class SbCalendar {
  readonly mode = input<CalendarMode>("single");
  /** Preselected ISO dates (`YYYY-MM-DD`). */
  readonly defaultSelected = input<string[]>();
  /** Controlled ISO dates. Updates the Bootstrap instance after mount. */
  readonly selected = input<string[]>();
  readonly numberOfMonths = input(1, { transform: numberAttribute });
  readonly dateMin = input<string>();
  readonly dateMax = input<string>();
  readonly firstWeekday = input<number | undefined, number | string | null | undefined>(undefined, {
    transform: (value) => (value == null || value === "" ? undefined : Number(value)),
  });
  readonly locale = input<string>();

  protected readonly selectionMode = selectionMode;
  protected readonly selectedDatesJson = () => {
    const dates = this.selected() ?? this.defaultSelected();
    return dates?.length ? JSON.stringify(dates) : null;
  };

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: BootstrapDatepicker | undefined;
    let destroyed = false;

    afterNextRender(async () => {
      const { Datepicker } = await import("bootstrap");
      if (destroyed) return;
      instance = Datepicker.getOrCreateInstance(el);
      // `selected` may have changed while Bootstrap loaded; the effect below only reaches a live instance.
      const value = this.selected();
      if (value !== undefined) instance.setSelectedDates(value);
    });

    effect(() => {
      const value = this.selected();
      if (value !== undefined) instance?.setSelectedDates(value);
    });

    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

export const SbCalendarImports = [SbCalendar] as const;
