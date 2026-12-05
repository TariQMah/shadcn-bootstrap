<script setup lang="ts">
const props = withDefaults(defineProps<{ orientation?: "vertical" | "horizontal" }>(), { orientation: "vertical" });
</script>

<template>
  <div
    role="group"
    data-slot="field"
    :data-orientation="props.orientation"
    :class="['form-field', { 'form-field-horizontal': props.orientation === 'horizontal' }]"
  >
    <slot />
  </div>
</template>
