<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { cn } from "@/lib/utils";
import { selectionMode, type DatePickerMode } from ".";

// Text input trigger. Opens Bootstrap's Datepicker popup on focus.

defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    class?: string;
    mode?: DatePickerMode;
    defaultSelected?: string[];
    defaultValue?: string;
    dateMin?: string;
    dateMax?: string;
    firstWeekday?: number;
    locale?: string;
    numberOfMonths?: number;
    placeholder?: string;
  }>(),
  { mode: "single", numberOfMonths: 1, placeholder: "Pick a date" },
);
const model = defineModel<string>();

// Bootstrap writes the picked date into the input without an input event, so read it on change.
const root = ref<HTMLInputElement>();
const onChange = () => (model.value = root.value?.value);
onMounted(() => root.value?.addEventListener("change.bs.datepicker", onChange));
onBeforeUnmount(() => root.value?.removeEventListener("change.bs.datepicker", onChange));
</script>

<template>
  <input
    ref="root"
    type="text"
    data-slot="date-picker"
    data-bs-toggle="datepicker"
    autocomplete="off"
    :data-bs-selection-mode="props.mode === 'single' ? undefined : selectionMode(props.mode)"
    :data-bs-selected-dates="props.defaultSelected?.length ? JSON.stringify(props.defaultSelected) : undefined"
    :data-bs-date-min="props.dateMin"
    :data-bs-date-max="props.dateMax"
    :data-bs-first-weekday="props.firstWeekday !== undefined ? String(props.firstWeekday) : undefined"
    :data-bs-locale="props.locale"
    :data-bs-display-months-count="props.numberOfMonths > 1 ? String(props.numberOfMonths) : undefined"
    :placeholder="props.placeholder"
    :value="model ?? props.defaultValue ?? (props.defaultSelected?.length === 1 ? props.defaultSelected[0] : undefined)"
    :class="cn('form-control date-picker', props.class)"
    v-bind="$attrs"
    @input="model = ($event.target as HTMLInputElement).value"
  >
</template>
