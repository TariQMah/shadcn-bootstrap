<script setup lang="ts">
import type { Component } from "vue";

/** `as` renders another element or component (e.g. "a" or "button") with the content classes. */
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "div" });
</script>

<template>
  <component :is="props.as" data-slot="bubble-content" class="bubble-content">
    <slot />
  </component>
</template>
