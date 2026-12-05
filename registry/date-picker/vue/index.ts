export type DatePickerMode = "single" | "multiple" | "range";

export const selectionMode = (mode: DatePickerMode = "single") =>
  mode === "range" ? "multiple-ranged" : mode === "multiple" ? "multiple" : "single";

export function formatSelected(dates: string[] | undefined, placeholder: string) {
  if (!dates?.length) return placeholder;
  if (dates.length === 1) return dates[0];
  return dates.join(" - ");
}

export { default as DatePicker } from "./DatePicker.vue";
export { default as DatePickerTrigger } from "./DatePickerTrigger.vue";
