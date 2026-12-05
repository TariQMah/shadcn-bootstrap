<script setup lang="ts">
import { useSidebar } from ".";

const props = withDefaults(
  defineProps<{
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
  }>(),
  { side: "left", variant: "sidebar", collapsible: "offcanvas" },
);
const { id, state } = useSidebar();
</script>

<template>
  <div
    v-if="props.collapsible === 'none'"
    data-slot="sidebar"
    data-state="expanded"
    data-collapsible="none"
    :data-variant="props.variant"
    :data-side="props.side"
    class="sidebar"
  >
    <div data-slot="sidebar-inner" class="sidebar-inner">
      <slot />
    </div>
  </div>
  <dialog
    v-else
    :id="id"
    data-slot="sidebar"
    aria-label="Sidebar"
    :data-state="state"
    :data-collapsible="props.collapsible"
    :data-variant="props.variant"
    :data-side="props.side"
    :class="['sidebar md:drawer', props.side === 'right' ? 'drawer-end' : 'drawer-start']"
  >
    <div data-slot="sidebar-inner" class="sidebar-inner">
      <slot />
    </div>
  </dialog>
</template>
