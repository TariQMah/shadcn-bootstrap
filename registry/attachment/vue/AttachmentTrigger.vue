<script setup lang="ts">
import type { Component } from "vue";

/** `as` renders another element or component (e.g. "a") with the trigger classes. */
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <component :is="props.as" data-slot="attachment-trigger" class="attachment-trigger" :type="props.as === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
