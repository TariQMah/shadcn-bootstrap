<script setup lang="ts">
import { computed, inject } from "vue";
import { popoverKey } from ".";

const props = defineProps<{
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px (default 4). */
  sideOffset?: number;
}>();
const id = inject(popoverKey);
// Vue's DOM types don't list `popover` yet, so it goes in through v-bind.
const native: Record<string, string> = { popover: "auto" };
const offset = computed(() => (props.sideOffset === undefined ? undefined : { "--sb-popover-offset": `${props.sideOffset}px` }));
</script>

<template>
  <div
    :id="id"
    v-bind="native"
    role="dialog"
    data-slot="popover-content"
    class="popover"
    :data-side="props.side === 'bottom' ? undefined : props.side"
    :data-align="props.align === 'center' ? undefined : props.align"
    :style="offset"
  >
    <slot />
  </div>
</template>
