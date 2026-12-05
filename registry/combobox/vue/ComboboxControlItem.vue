<script setup lang="ts">
// One option of a ComboboxControlList. `selected` marks a value chosen from the start.
const props = withDefaults(defineProps<{ value: string; selected?: boolean }>(), { selected: false });
</script>

<template>
  <button
    type="button"
    data-slot="combobox-control-item"
    role="option"
    :aria-selected="props.selected"
    :data-bs-value="props.value"
    :class="['menu-item', { selected: props.selected }]"
  >
    <slot />
  </button>
</template>
