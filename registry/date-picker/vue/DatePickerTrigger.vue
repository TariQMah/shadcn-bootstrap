<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "@/lib/utils";
import { formatSelected, selectionMode, type DatePickerMode } from ".";

// Outline button trigger with a calendar icon and `[data-bs-datepicker-display]` label.

const props = withDefaults(
  defineProps<{
    class?: string;
    mode?: DatePickerMode;
    defaultSelected?: string[];
    dateMin?: string;
    dateMax?: string;
    firstWeekday?: number;
    locale?: string;
    numberOfMonths?: number;
    placeholder?: string;
    disabled?: boolean;
    id?: string;
    as?: string;
  }>(),
  { mode: "single", numberOfMonths: 1, placeholder: "Pick a date", as: "button" },
);

const label = computed(() => formatSelected(props.defaultSelected, props.placeholder));

// Bootstrap only rewrites the display's text after a pick, so track emptiness from its change event.
const empty = ref(!props.defaultSelected?.length);
watch(() => props.defaultSelected, (dates) => (empty.value = !dates?.length));
const root = ref<HTMLElement>();
const onChange = (event: Event) => (empty.value = !(event as Event & { dates?: string[] }).dates?.length);
onMounted(() => root.value?.addEventListener("change.bs.datepicker", onChange));
onBeforeUnmount(() => root.value?.removeEventListener("change.bs.datepicker", onChange));
</script>

<template>
  <component
    :is="props.as"
    ref="root"
    :type="props.as === 'button' ? 'button' : undefined"
    aria-haspopup="dialog"
    data-slot="date-picker-trigger"
    data-bs-toggle="datepicker"
    :data-bs-selection-mode="props.mode === 'single' ? undefined : selectionMode(props.mode)"
    :data-bs-selected-dates="props.defaultSelected?.length ? JSON.stringify(props.defaultSelected) : undefined"
    :data-bs-date-min="props.dateMin"
    :data-bs-date-max="props.dateMax"
    :data-bs-first-weekday="props.firstWeekday !== undefined ? String(props.firstWeekday) : undefined"
    :data-bs-locale="props.locale"
    :data-bs-display-months-count="props.numberOfMonths > 1 ? String(props.numberOfMonths) : undefined"
    :id="props.id"
    :disabled="props.disabled"
    :class="cn('btn btn-outline date-picker-trigger', props.class)"
  >
    <slot>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </svg>
      <span data-bs-datepicker-display :data-empty="empty ? 'true' : undefined">{{ label }}</span>
    </slot>
  </component>
</template>
