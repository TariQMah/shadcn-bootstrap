<script setup lang="ts">
// Attributes (class included) go to the <table>, not the scroll container.
defineOptions({ inheritAttrs: false });
</script>

<template>
  <div data-slot="table-container" class="table-container">
    <table data-slot="table" class="table" v-bind="$attrs"><slot /></table>
  </div>
</template>
