<script setup lang="ts">
import type { Component } from "vue";

// `active` marks the current page. `as` renders another element or component (e.g. RouterLink).
const props = withDefaults(defineProps<{ href?: string; active?: boolean; as?: string | Component }>(), { as: "a" });
</script>

<template>
  <component
    :is="props.as"
    :href="props.href"
    data-slot="navigation-menu-link"
    :data-active="props.active || undefined"
    :aria-current="props.active ? 'page' : undefined"
    :class="['navigation-menu-link', { active: props.active }]"
  >
    <slot />
  </component>
</template>
