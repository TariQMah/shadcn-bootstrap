<script setup lang="ts">
import type { ToasterPosition } from ".";

// Sonner's look on Bootstrap's .toast-container. Bootstrap's JS hides a toast from
// data-bs-dismiss="toast" and shows one with Toast.getOrCreateInstance(element).show().
const props = withDefaults(
  defineProps<{
    /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
    position?: ToasterPosition;
    /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
    expand?: boolean;
  }>(),
  { position: "bottom-right", expand: false },
);
</script>

<template>
  <section
    data-slot="toaster"
    aria-label="Notifications"
    aria-live="polite"
    aria-relevant="additions text"
    :data-position="props.position === 'static' ? undefined : props.position"
    :class="['toast-container', { 'toast-container-stacked': !props.expand }]"
  >
    <slot />
  </section>
</template>
