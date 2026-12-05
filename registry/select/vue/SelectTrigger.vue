<script setup lang="ts">
import { inject } from "vue";
import { selectKey } from ".";

const props = withDefaults(defineProps<{ size?: "sm" | "default"; disabled?: boolean }>(), { size: "default" });
const select = inject(selectKey, null);
</script>

<template>
  <button
    type="button"
    data-slot="select-trigger"
    :data-size="props.size"
    data-bs-toggle="combobox"
    role="combobox"
    aria-haspopup="listbox"
    aria-expanded="false"
    :aria-controls="select?.contentId"
    :disabled="props.disabled || select?.disabled.value"
    :class="['form-control combobox-toggle select-trigger', { 'form-control-sm': props.size === 'sm' }]"
  >
    <slot />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </button>
</template>
