<script setup lang="ts">
// Bootstrap adds aria-haspopup / aria-expanded and draws the chevron.
const props = defineProps<{ inset?: boolean; disabled?: boolean }>();
</script>

<template>
  <button
    type="button"
    data-slot="dropdown-menu-sub-trigger"
    :data-inset="props.inset || undefined"
    role="menuitem"
    :disabled="props.disabled"
    :class="['menu-item', { 'menu-item-inset': props.inset }]"
  >
    <slot />
  </button>
</template>
