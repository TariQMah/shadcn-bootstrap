<script setup lang="ts">
import type { EmptyMediaVariant } from ".";

const props = withDefaults(defineProps<{ variant?: EmptyMediaVariant }>(), { variant: "default" });
</script>

<template>
  <div
    data-slot="empty-icon"
    :data-variant="props.variant"
    :class="['empty-media', { 'empty-media-icon': props.variant === 'icon' }]"
  >
    <slot />
  </div>
</template>
