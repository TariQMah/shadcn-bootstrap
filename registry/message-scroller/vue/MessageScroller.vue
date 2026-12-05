<script setup lang="ts">
// A focusable region named "Messages" by default; pass aria-label to rename it.
const props = withDefaults(defineProps<{ tabindex?: number | string; ariaLabel?: string }>(), {
  tabindex: 0,
  ariaLabel: "Messages",
});
</script>

<template>
  <div
    data-slot="message-scroller"
    role="region"
    :aria-label="props.ariaLabel"
    :tabindex="props.tabindex"
    class="message-scroller scroll-area"
  >
    <slot />
  </div>
</template>
