<script setup lang="ts">
const props = defineProps<{ inset?: boolean }>();
</script>

<template>
  <div
    data-slot="dropdown-menu-label"
    :data-inset="props.inset || undefined"
    :class="['menu-header', { 'menu-item-inset': props.inset }]"
  >
    <slot />
  </div>
</template>
