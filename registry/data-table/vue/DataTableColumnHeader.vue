<script setup lang="ts">
// Put inside a TableHead. Wire clicks in the app, and put aria-sort on the
// TableHead (the column header cell), not on this button.
withDefaults(defineProps<{ type?: "button" | "submit" | "reset" }>(), { type: "button" });
</script>

<template>
  <button :type="type" data-slot="data-table-column-header" class="data-table-column-header"><slot /></button>
</template>
