<script setup lang="ts">
// Inline addons sit where you place them (before or after the input).
const props = withDefaults(defineProps<{ align?: "inline-start" | "inline-end" | "block-start" | "block-end" }>(), {
  align: "inline-start",
});
</script>

<template>
  <div
    data-slot="input-group-addon"
    :data-align="props.align"
    :class="['input-group-text', {
      'input-group-text-block-start': props.align === 'block-start',
      'input-group-text-block-end': props.align === 'block-end',
    }]"
  >
    <slot />
  </div>
</template>
