"use client";

import * as React from "react";
import type { Datepicker as BootstrapDatepicker } from "bootstrap";
import { cn } from "@/lib/utils";

// shadcn's Calendar (react-day-picker) on Bootstrap 6's Datepicker inline calendar.
// Bootstrap's Datepicker plugin (vanilla-calendar-pro) draws the grid; this component
// only maps props to data-bs-* attributes and classes.
//
// Differences from shadcn:
// - `mode="range"` maps to Bootstrap's `multiple-ranged` (not react-day-picker's range object).
// - `selected` / `defaultSelected` are ISO date strings (`YYYY-MM-DD`), not Date objects.
// - There is no `onSelect` callback prop: listen for `change.bs.datepicker` on the element,
//   or call `bootstrap.Datepicker.getOrCreateInstance(el).getSelectedDates()`.
// - Caption layout / dropdown month-year are VCP's built-in header buttons, not a prop.

export type CalendarMode = "single" | "multiple" | "range";

const selectionMode = (mode: CalendarMode) =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";

type CalendarProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** Selection mode. `"range"` is Bootstrap's `multiple-ranged`. */
  mode?: CalendarMode;
  /** Preselected ISO dates (`YYYY-MM-DD`). */
  defaultSelected?: string[];
  /** Controlled ISO dates. Updates the Bootstrap instance after mount. */
  selected?: string[];
  /** Months shown side by side (Bootstrap `displayMonthsCount`). */
  numberOfMonths?: number;
  /** Earliest selectable ISO date. */
  dateMin?: string;
  /** Latest selectable ISO date. */
  dateMax?: string;
  /** First weekday: 0 = Sunday, 1 = Monday (default). */
  firstWeekday?: number;
  locale?: string;
};

function Calendar({
  className,
  mode = "single",
  defaultSelected,
  selected,
  numberOfMonths = 1,
  dateMin,
  dateMax,
  firstWeekday,
  locale,
  ref,
  ...props
}: CalendarProps) {
  const root = React.useRef<HTMLDivElement | null>(null);
  const instance = React.useRef<BootstrapDatepicker | null>(null);
  const initial = selected ?? defaultSelected;
  const selectedRef = React.useRef(selected);
  selectedRef.current = selected;

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let canceled = false;
    import("bootstrap").then(({ Datepicker }) => {
      if (canceled || !root.current) return;
      instance.current = Datepicker.getOrCreateInstance(root.current);
      // `selected` may have changed while Bootstrap loaded; the effect below only reaches a live instance.
      if (selectedRef.current !== undefined) instance.current.setSelectedDates(selectedRef.current);
    });
    return () => {
      canceled = true;
      instance.current?.dispose();
      instance.current = null;
    };
  }, []);

  React.useEffect(() => {
    if (selected !== undefined && instance.current) {
      instance.current.setSelectedDates(selected);
    }
  }, [selected]);

  return (
    <div
      ref={(node) => {
        root.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="calendar"
      data-bs-toggle="datepicker"
      data-bs-inline="true"
      data-bs-selection-mode={mode === "single" ? undefined : selectionMode(mode)}
      data-bs-selected-dates={initial?.length ? JSON.stringify(initial) : undefined}
      data-bs-display-months-count={numberOfMonths > 1 ? String(numberOfMonths) : undefined}
      data-bs-date-min={dateMin}
      data-bs-date-max={dateMax}
      data-bs-first-weekday={firstWeekday !== undefined ? String(firstWeekday) : undefined}
      data-bs-locale={locale}
      className={cn("calendar", className)}
      {...props}
    />
  );
}

export { Calendar };
