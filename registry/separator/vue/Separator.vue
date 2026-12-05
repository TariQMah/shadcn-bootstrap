<script setup lang="ts">
// decorative (the default): role="none". Otherwise a semantic role="separator".
const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical"; decorative?: boolean }>(), {
  orientation: "horizontal",
  decorative: true,
});
</script>

<template>
  <div
    data-slot="separator"
    :data-orientation="props.orientation"
    :role="props.decorative ? 'none' : 'separator'"
    :aria-orientation="!props.decorative && props.orientation === 'vertical' ? 'vertical' : undefined"
    :class="props.orientation === 'vertical' ? 'vr' : 'separator'"
  />
</template>
