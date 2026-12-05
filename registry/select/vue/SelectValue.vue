<script setup lang="ts">
import { computed, inject } from "vue";
import { selectKey } from ".";

// Bootstrap rewrites this element's text on selection, so it renders plain text (v-text).
const props = defineProps<{ placeholder?: string }>();
const select = inject(selectKey, null);
const label = computed(() => select?.label.value);
</script>

<template>
  <span
    data-slot="select-value"
    :class="['combobox-value', { 'combobox-placeholder': !label }]"
    v-text="label ?? props.placeholder"
  />
</template>
