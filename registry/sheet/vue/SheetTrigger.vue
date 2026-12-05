<script setup lang="ts">
import { inject, type Component } from "vue";
import { sheetKey } from ".";

// as="a", or :as="Button" variant="outline" to render a styled button.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const sheet = inject(sheetKey, null);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="sheet-trigger"
    data-bs-toggle="drawer"
    :data-bs-target="sheet ? `#${sheet.id.value}` : undefined"
    aria-haspopup="dialog"
    :aria-controls="sheet?.id.value"
  >
    <slot />
  </component>
</template>
