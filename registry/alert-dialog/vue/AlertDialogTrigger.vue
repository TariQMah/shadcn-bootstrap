<script setup lang="ts">
import { inject, type Component } from "vue";
import { alertDialogKey } from ".";

// as="a", or :as="Button" variant="outline" to render a styled button.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const dialog = inject(alertDialogKey, null);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="alert-dialog-trigger"
    data-bs-toggle="dialog"
    :data-bs-target="dialog ? `#${dialog.id.value}` : undefined"
    aria-haspopup="dialog"
    :aria-controls="dialog?.id.value"
  >
    <slot />
  </component>
</template>
