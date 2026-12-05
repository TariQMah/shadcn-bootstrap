<script setup lang="ts">
import { useAttrs } from "vue";
import { useSidebar } from ".";

// Opens the drawer below md (Bootstrap) and collapses the column from md up.
// Attributes and listeners go to both buttons (only one is shown at a time), except `id`,
// which stays unique on the desktop one.
defineOptions({ inheritAttrs: false });
const { id, open, toggleSidebar } = useSidebar();
const attrs = useAttrs();
// A function, not a computed: attrs aren't reactive, but the template re-reads them on each render.
const mobileAttrs = () => {
  const { id: _id, ...rest } = attrs;
  return rest;
};
</script>

<template>
  <span data-slot="sidebar-trigger" class="sidebar-trigger">
    <button
      type="button"
      data-bs-toggle="drawer"
      :data-bs-target="`#${id}`"
      :aria-controls="id"
      aria-label="Toggle Sidebar"
      class="btn btn-text btn-icon btn-sm sidebar-trigger-mobile"
      v-bind="mobileAttrs()"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg>
    </button>
    <button
      type="button"
      :aria-controls="id"
      :aria-expanded="open !== false"
      aria-label="Toggle Sidebar"
      class="btn btn-text btn-icon btn-sm sidebar-trigger-desktop"
      v-bind="$attrs"
      @click="toggleSidebar"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg>
    </button>
  </span>
</template>
