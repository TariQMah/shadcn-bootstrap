<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { Datepicker as BootstrapDatepicker } from "bootstrap";
import { cn } from "@/lib/utils";
import { selectionMode, type CalendarMode } from "./utils";

// shadcn's Calendar on Bootstrap 6's Datepicker inline calendar. Bootstrap draws the
// grid; this maps props to data-bs-* attributes. Listen for `change.bs.datepicker`
// for selection changes; `selected` is a controlled ISO string array.

const props = withDefaults(
  defineProps<{
    class?: string;
    mode?: CalendarMode;
    defaultSelected?: string[];
    selected?: string[];
    numberOfMonths?: number;
    dateMin?: string;
    dateMax?: string;
    firstWeekday?: number;
    locale?: string;
  }>(),
  { mode: "single", numberOfMonths: 1 },
);

const root = ref<HTMLElement>();
let instance: BootstrapDatepicker | null = null;
let unmounted = false;

const initial = () => props.selected ?? props.defaultSelected;

onMounted(async () => {
  const el = root.value;
  if (!el) return;
  const { Datepicker } = await import("bootstrap");
  if (unmounted) return;
  instance = Datepicker.getOrCreateInstance(el);
  // `selected` may have changed while Bootstrap loaded; the watcher below only reaches a live instance.
  if (props.selected !== undefined) instance.setSelectedDates(props.selected);
});

onBeforeUnmount(() => {
  unmounted = true;
  instance?.dispose();
  instance = null;
});

watch(
  () => props.selected,
  (value) => {
    if (value !== undefined) instance?.setSelectedDates(value);
  },
);
</script>

<template>
  <div
    ref="root"
    data-slot="calendar"
    data-bs-toggle="datepicker"
    data-bs-inline="true"
    :data-bs-selection-mode="props.mode === 'single' ? undefined : selectionMode(props.mode)"
    :data-bs-selected-dates="initial()?.length ? JSON.stringify(initial()) : undefined"
    :data-bs-display-months-count="props.numberOfMonths > 1 ? String(props.numberOfMonths) : undefined"
    :data-bs-date-min="props.dateMin"
    :data-bs-date-max="props.dateMax"
    :data-bs-first-weekday="props.firstWeekday !== undefined ? String(props.firstWeekday) : undefined"
    :data-bs-locale="props.locale"
    :class="cn('calendar', props.class)"
  />
</template>
