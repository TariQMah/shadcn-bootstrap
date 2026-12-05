<script setup lang="ts">
import type { Component } from "vue";
import { markerVariants, type MarkerVariant } from ".";

/** `as` renders another element or component (e.g. "a" or "button") with the marker classes. */
const props = withDefaults(defineProps<{ variant?: MarkerVariant; as?: string | Component }>(), {
  variant: "default",
  as: "div",
});
</script>

<template>
  <component
    :is="props.as"
    data-slot="marker"
    :data-variant="props.variant"
    :class="markerVariants({ variant: props.variant })"
  >
    <slot />
  </component>
</template>
