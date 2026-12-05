<script setup lang="ts">
import { computed } from "vue";
import { aspectRatioClass } from ".";

// ratio is width divided by height, e.g. :ratio="16 / 9".
const props = withDefaults(defineProps<{ ratio?: number }>(), { ratio: 1 });
const ratioClass = computed(() => aspectRatioClass(props.ratio));
</script>

<template>
  <div
    data-slot="aspect-ratio"
    :class="['aspect-ratio', ratioClass]"
    :style="ratioClass ? undefined : { '--bs-ratio': props.ratio }"
  >
    <slot />
  </div>
</template>
