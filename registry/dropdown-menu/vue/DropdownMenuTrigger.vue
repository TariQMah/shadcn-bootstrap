<script setup lang="ts">
import type { Component } from "vue";

// Bootstrap's menu.js opens the menu from data-bs-toggle="menu". Placement and offset are
// Bootstrap options on the trigger: data-bs-placement="bottom-end", data-bs-offset="0,4".
// Render another component as the trigger with `as`: <DropdownMenuTrigger :as="Button" variant="outline">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="dropdown-menu-trigger"
    data-bs-toggle="menu"
    aria-haspopup="menu"
    aria-expanded="false"
  >
    <slot />
  </component>
</template>
