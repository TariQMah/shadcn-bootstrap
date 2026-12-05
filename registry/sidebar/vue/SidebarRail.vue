<script setup lang="ts">
import { useSidebar } from ".";

const { id, toggleSidebar } = useSidebar();
</script>

<template>
  <button
    type="button"
    data-slot="sidebar-rail"
    :aria-controls="id"
    aria-label="Toggle Sidebar"
    title="Toggle Sidebar"
    tabindex="-1"
    class="sidebar-rail"
    @click="toggleSidebar"
  />
</template>
