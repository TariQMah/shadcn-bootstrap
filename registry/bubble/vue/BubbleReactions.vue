<script setup lang="ts">
import type { BubbleReactionsAlign, BubbleReactionsSide } from ".";

const props = withDefaults(defineProps<{ side?: BubbleReactionsSide; align?: BubbleReactionsAlign }>(), {
  side: "bottom",
  align: "end",
});
</script>

<template>
  <div
    data-slot="bubble-reactions"
    :data-side="props.side"
    :data-align="props.align"
    class="bubble-reactions"
  >
    <slot />
  </div>
</template>
