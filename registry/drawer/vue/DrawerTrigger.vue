<script setup lang="ts">
import { inject, type Component } from "vue";
import { drawerKey } from ".";

// as="a", or :as="Button" variant="outline" to render a styled button.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const drawer = inject(drawerKey, null);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="drawer-trigger"
    data-bs-toggle="drawer"
    :data-bs-target="drawer ? `#${drawer.id.value}` : undefined"
    aria-haspopup="dialog"
    :aria-controls="drawer?.id.value"
  >
    <slot />
  </component>
</template>
