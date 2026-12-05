<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px (default 4). */
  sideOffset?: number;
}>();
const offset = computed(() => (props.sideOffset === undefined ? undefined : { "--sb-hover-card-offset": `${props.sideOffset}px` }));
</script>

<template>
  <div
    data-slot="hover-card-content"
    class="popover hover-card-content"
    :data-side="props.side === 'bottom' ? undefined : props.side"
    :data-align="props.align === 'center' ? undefined : props.align"
    :style="offset"
  >
    <slot />
  </div>
</template>
