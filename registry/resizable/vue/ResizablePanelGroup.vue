<script setup lang="ts">
import { computed, provide } from "vue";
import { resizableDirectionKey } from ".";

// Layout and styling only. Drag behavior is a later small ESM helper; this port does not
// use react-resizable-panels. shadcn's `orientation` prop is `direction` here.
const props = withDefaults(defineProps<{ direction?: "horizontal" | "vertical" }>(), {
  direction: "horizontal",
});

// Handles inside default their aria-orientation from this.
provide(resizableDirectionKey, computed(() => props.direction));
</script>

<template>
  <div data-slot="resizable-panel-group" :data-direction="props.direction" class="resizable-panel-group">
    <slot />
  </div>
</template>
