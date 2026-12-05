<script setup lang="ts">
// Renders nothing itself: <Tooltip> reads its text and props and Bootstrap draws the tooltip.
defineProps<{
  /** Bootstrap placement (default top). */
  side?: "top" | "right" | "bottom" | "left";
  /** Gap to the trigger in px (Bootstrap's default is 6, arrow included). */
  sideOffset?: number;
}>();
</script>

<template>
  <template v-if="false"><slot /></template>
</template>
