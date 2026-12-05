<script setup lang="ts">
import { bubbleVariants, type BubbleAlign, type BubbleVariant } from ".";

const props = withDefaults(defineProps<{ variant?: BubbleVariant; align?: BubbleAlign }>(), {
  variant: "default",
  align: "start",
});
</script>

<template>
  <div
    data-slot="bubble"
    :data-variant="props.variant"
    :data-align="props.align"
    :class="bubbleVariants({ variant: props.variant, align: props.align })"
  >
    <slot />
  </div>
</template>
