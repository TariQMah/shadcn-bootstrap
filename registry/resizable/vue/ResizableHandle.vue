<script setup lang="ts">
import { computed, inject } from "vue";
import { resizableDirectionKey } from ".";

// `orientation` is the separator's aria-orientation; it defaults from the group (vertical bar
// for a horizontal group, horizontal bar for a vertical group). `withHandle` shows the grip.
// Not focusable yet: a focusable separator needs aria-value* and arrow-key resizing, which
// arrive with the drag helper.
const props = withDefaults(
  defineProps<{ withHandle?: boolean; orientation?: "horizontal" | "vertical" }>(),
  { withHandle: false, orientation: undefined },
);
const direction = inject(resizableDirectionKey, undefined);
const orientation = computed(
  () => props.orientation ?? (direction?.value === "vertical" ? "horizontal" : "vertical"),
);
</script>

<template>
  <div
    data-slot="resizable-handle"
    role="separator"
    :aria-orientation="orientation"
    class="resizable-handle"
  >
    <div v-if="props.withHandle" class="resizable-handle-grip" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="12" r="1" />
        <circle cx="9" cy="5" r="1" />
        <circle cx="9" cy="19" r="1" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="15" cy="5" r="1" />
        <circle cx="15" cy="19" r="1" />
      </svg>
    </div>
  </div>
</template>
