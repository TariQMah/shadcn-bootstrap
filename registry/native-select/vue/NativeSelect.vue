<script setup lang="ts">
// v-model for a controlled select. Without it the select keeps its own value
// (the first option, or one marked `selected`).
const props = withDefaults(defineProps<{ size?: "sm" | "default" }>(), { size: "default" });
const model = defineModel<string>();
</script>

<template>
  <select
    v-bind="model === undefined ? {} : { value: model }"
    data-slot="native-select"
    :data-size="props.size"
    :class="['form-control', { 'form-control-sm': props.size === 'sm' }]"
    @change="model = ($event.target as HTMLSelectElement).value"
  >
    <slot />
  </select>
</template>
