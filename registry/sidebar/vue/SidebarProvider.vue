<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { sidebarKey } from ".";

// From md (768px) up the sidebar is a column that collapses (v-model:open); below md it is
// Bootstrap's drawer, opened by SidebarTrigger's data-bs-toggle="drawer" button.
const props = withDefaults(defineProps<{ defaultOpen?: boolean }>(), { defaultOpen: true });
const open = defineModel<boolean | undefined>("open", { default: undefined });
if (open.value === undefined) open.value = props.defaultOpen;

const id = `sidebar-${(useId() ?? "").replace(/[^\w-]/g, "")}`;
const setOpen = (value: boolean) => {
  open.value = value;
};

provide(sidebarKey, {
  id,
  state: computed(() => (open.value === false ? "collapsed" : "expanded")),
  open,
  setOpen,
  toggleSidebar: () => setOpen(open.value === false),
});
</script>

<template>
  <div data-slot="sidebar-wrapper" class="sidebar-wrapper">
    <slot />
  </div>
</template>
