<script setup lang="ts">
import { computed } from "vue";

// CSS only: the content shows while the pointer is over the card or focus is inside it.
const props = defineProps<{
  /** ms before the card opens (default 700). */
  openDelay?: number;
  /** ms before the card closes (default 300). */
  closeDelay?: number;
}>();
const delays = computed(() => ({
  "--sb-hover-card-open-delay": props.openDelay === undefined ? undefined : `${props.openDelay}ms`,
  "--sb-hover-card-close-delay": props.closeDelay === undefined ? undefined : `${props.closeDelay}ms`,
}));
</script>

<template>
  <div data-slot="hover-card" class="hover-card" :style="delays"><slot /></div>
</template>
