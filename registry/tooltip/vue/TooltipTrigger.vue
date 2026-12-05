<script setup lang="ts">
import { onBeforeUnmount, onUpdated, ref, useAttrs, type Component, type ComponentPublicInstance } from "vue";

// `as` renders another element or component as the trigger: <TooltipTrigger :as="Button" variant="outline">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const attrs = useAttrs();
const root = ref<Element | ComponentPublicInstance | null>(null);
const element = () => (root.value instanceof Element ? root.value : (root.value?.$el as Element | undefined));

// Bootstrap creates the tooltip on the first hover or focus and reads its text then. Push later
// text (data-bs-title from <Tooltip>) into it, and dispose of it with the trigger. Its JS is ESM
// and reads `document`, so it loads on the client, after an update or before unmount.
let title = attrs["data-bs-title"];
onUpdated(async () => {
  const el = element();
  if (attrs["data-bs-title"] === title || !el) return;
  title = attrs["data-bs-title"];
  const text = String(title ?? "");
  const { Tooltip } = await import("bootstrap");
  Tooltip.getInstance(el)?.setContent({ ".tooltip-inner": text });
});
onBeforeUnmount(() => {
  const el = element();
  if (el) import("bootstrap").then(({ Tooltip }) => Tooltip.getInstance(el)?.dispose());
});
</script>

<template>
  <component :is="props.as" ref="root" data-slot="tooltip-trigger" data-bs-toggle="tooltip" :type="props.as === 'button' ? 'button' : undefined">
    <slot />
  </component>
</template>
