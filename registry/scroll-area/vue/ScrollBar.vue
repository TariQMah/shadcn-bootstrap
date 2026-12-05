<script setup lang="ts">
// Browsers draw the scrollbar, so this is an empty marker:
// <ScrollBar orientation="horizontal" /> as a direct child of ScrollArea turns on horizontal scrolling.
const props = withDefaults(defineProps<{ orientation?: "vertical" | "horizontal" }>(), { orientation: "vertical" });
</script>

<template>
  <div data-slot="scroll-area-scrollbar" :data-orientation="props.orientation" aria-hidden="true" class="scroll-area-scrollbar" />
</template>
