<script setup lang="ts">
import type { CodeBlockSize, CodeBlockVariant } from ".";

const props = withDefaults(defineProps<{ variant?: CodeBlockVariant; size?: CodeBlockSize }>(), {
  variant: "default",
  size: "default",
});
</script>

<template>
  <div
    data-slot="code-block"
    :data-variant="props.variant"
    :data-size="props.size"
    :class="['code-block', { 'code-block-destructive': props.variant === 'destructive', 'code-block-sm': props.size === 'sm' }]"
  >
    <slot />
  </div>
</template>
