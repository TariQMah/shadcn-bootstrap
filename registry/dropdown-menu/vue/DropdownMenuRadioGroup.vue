<script setup lang="ts">
import { provide } from "vue";
import { dropdownMenuRadioGroupKey } from ".";

// v-model for a controlled group, or default-value for an uncontrolled one.
// Renders no element: Bootstrap's keyboard navigation needs the items directly in the menu.
const props = defineProps<{ defaultValue?: string }>();
const model = defineModel<string>();
if (model.value === undefined) model.value = props.defaultValue;

provide(dropdownMenuRadioGroupKey, { model });
</script>

<template>
  <slot />
</template>
