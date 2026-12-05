<script setup lang="ts">
import { computed, inject } from "vue";
import { selectKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const select = inject(selectKey, null);
const selected = computed(() => select?.model.value === props.value);
</script>

<template>
  <button
    type="button"
    data-slot="select-item"
    role="option"
    :aria-selected="selected"
    :data-bs-value="props.value"
    :disabled="props.disabled"
    :class="['menu-item', { selected }]"
  >
    <slot />
    <svg class="menu-item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
  </button>
</template>
