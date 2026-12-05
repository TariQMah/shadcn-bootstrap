<script setup lang="ts">
const props = withDefaults(defineProps<{ variant?: "legend" | "label" }>(), { variant: "legend" });
</script>

<template>
  <legend
    data-slot="field-legend"
    :data-variant="props.variant"
    :class="['field-legend', { 'field-legend-label': props.variant === 'label' }]"
  >
    <slot />
  </legend>
</template>
