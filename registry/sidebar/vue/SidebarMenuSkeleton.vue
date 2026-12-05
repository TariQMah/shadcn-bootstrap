<script setup lang="ts">
import { useId } from "vue";

const props = defineProps<{ showIcon?: boolean }>();
// A width between 50% and 90%, stable between the server and the client.
const id = useId() ?? "";
const width = `${50 + ([...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 41)}%`;
</script>

<template>
  <div data-slot="sidebar-menu-skeleton" class="sidebar-menu-skeleton">
    <div v-if="props.showIcon" data-slot="sidebar-menu-skeleton-icon" class="sidebar-menu-skeleton-icon" />
    <div data-slot="sidebar-menu-skeleton-text" class="sidebar-menu-skeleton-text" :style="{ '--sb-skeleton-width': width }" />
  </div>
</template>
