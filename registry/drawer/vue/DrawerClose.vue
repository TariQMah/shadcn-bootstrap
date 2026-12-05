<script setup lang="ts">
import type { Component } from "vue";

// as="a", or :as="Button" variant="outline" to render a styled button.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="drawer-close"
    data-bs-dismiss="drawer"
  >
    <slot />
  </component>
</template>
