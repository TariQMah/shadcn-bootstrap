<script setup lang="ts">
import type { Component } from "vue";

const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "div" });
</script>

<template>
  <component :is="props.as" data-slot="sidebar-group-label" class="sidebar-group-label">
    <slot />
  </component>
</template>
