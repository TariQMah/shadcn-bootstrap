<script setup lang="ts">
import { inject } from "vue";
import { selectKey } from "@/components/ui/select";

const props = withDefaults(defineProps<{ size?: "sm" | "default"; disabled?: boolean }>(), { size: "default" });
const select = inject(selectKey, null);
</script>

<template>
  <button
    type="button"
    data-slot="combobox-trigger"
    data-bs-toggle="combobox"
    role="combobox"
    aria-haspopup="listbox"
    aria-expanded="false"
    :aria-controls="select?.contentId"
    :disabled="props.disabled || select?.disabled.value"
    :class="['btn btn-outline', { 'btn-sm': props.size === 'sm' }, 'combobox-toggle combobox-trigger']"
  >
    <slot />
    <svg class="combobox-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
  </button>
</template>
