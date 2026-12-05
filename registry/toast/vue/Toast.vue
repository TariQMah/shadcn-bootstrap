<script setup lang="ts">
import { toastVariants, type ToastVariant } from ".";

const props = withDefaults(
  defineProps<{
    /** Sonner's richColors for each type. */
    variant?: ToastVariant;
    /** Rendered shown (Bootstrap's .show). */
    open?: boolean;
  }>(),
  { variant: "default", open: true },
);
</script>

<!-- Announced through the Toaster's live region, so it has no live attributes of its own. -->
<template>
  <div data-slot="toast" :class="['toast', toastVariants[props.variant], { show: props.open }]">
    <slot />
  </div>
</template>
