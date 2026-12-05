<script setup lang="ts">
// Sets the reading direction for its subtree with the HTML dir attribute. Its wrapper has
// display: contents, so it doesn't affect layout. Read the value with useDirection().
import { computed, provide } from "vue";
import { directionKey, type Direction } from ".";

const props = defineProps<{ dir?: Direction; direction?: Direction }>();
const value = computed<Direction>(() => props.direction ?? props.dir ?? "ltr");

provide(directionKey, value);
</script>

<template>
  <div data-slot="direction" class="direction" :dir="value"><slot /></div>
</template>
