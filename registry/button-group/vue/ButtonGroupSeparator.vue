<script setup lang="ts">
const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical" }>(), { orientation: "vertical" });
</script>

<template>
  <div role="separator" :aria-orientation="props.orientation" data-slot="button-group-separator" class="btn-group-separator" />
</template>
