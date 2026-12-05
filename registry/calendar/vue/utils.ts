export type CalendarMode = "single" | "multiple" | "range";

export const selectionMode = (mode: CalendarMode = "single") =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";
