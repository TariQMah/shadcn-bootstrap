<script setup lang="ts">
import type { Component } from "vue";

const props = withDefaults(defineProps<{ as?: string | Component; showOnHover?: boolean }>(), { as: "button" });
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="sidebar-menu-action"
    :class="['sidebar-menu-action', { 'sidebar-menu-action-hover': props.showOnHover }]"
  >
    <slot />
  </component>
</template>
