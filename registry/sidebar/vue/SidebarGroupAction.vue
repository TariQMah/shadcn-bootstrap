<script setup lang="ts">
import type { Component } from "vue";

const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="sidebar-group-action"
    class="sidebar-group-action"
  >
    <slot />
  </component>
</template>
