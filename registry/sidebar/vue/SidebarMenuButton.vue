<script setup lang="ts">
import { computed, type Component } from "vue";
import { sidebarMenuButtonVariants } from ".";

const props = withDefaults(
  defineProps<{
    as?: string | Component;
    isActive?: boolean;
    variant?: "default" | "outline";
    size?: "default" | "sm" | "lg";
    /** Shown (by Bootstrap's tooltip) only while the sidebar is collapsed to icons. */
    tooltip?: string;
  }>(),
  { as: "button", variant: "default", size: "default" },
);

const tooltipAttrs = computed(() =>
  props.tooltip
    ? {
        "data-bs-toggle": "tooltip",
        "data-bs-title": props.tooltip,
        "data-bs-placement": "right",
        "data-bs-custom-class": "sidebar-tooltip",
      }
    : {},
);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="sidebar-menu-button"
    :data-size="props.size"
    :data-active="props.isActive"
    :aria-current="props.isActive ? 'page' : undefined"
    :class="sidebarMenuButtonVariants({ variant: props.variant, size: props.size, class: props.isActive ? 'active' : undefined })"
    v-bind="tooltipAttrs"
  >
    <slot />
  </component>
</template>
