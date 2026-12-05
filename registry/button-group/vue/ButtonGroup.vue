<script setup lang="ts">
const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical" }>(), { orientation: "horizontal" });
</script>

<template>
  <div
    role="group"
    data-slot="button-group"
    :data-orientation="props.orientation"
    :class="props.orientation === 'vertical' ? 'btn-group-vertical' : 'btn-group'"
  >
    <slot />
  </div>
</template>
