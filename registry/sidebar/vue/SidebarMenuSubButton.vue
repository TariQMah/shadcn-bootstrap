<script setup lang="ts">
import type { Component } from "vue";

const props = withDefaults(defineProps<{ as?: string | Component; size?: "sm" | "md"; isActive?: boolean }>(), {
  as: "a",
  size: "md",
});
</script>

<template>
  <component
    :is="props.as"
    data-slot="sidebar-menu-sub-button"
    :data-size="props.size"
    :data-active="props.isActive"
    :aria-current="props.isActive ? 'page' : undefined"
    :class="['sidebar-menu-sub-button', { 'sidebar-menu-sub-button-sm': props.size === 'sm', active: props.isActive }]"
  >
    <slot />
  </component>
</template>
