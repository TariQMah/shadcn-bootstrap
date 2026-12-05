<script setup lang="ts">
// v-model for a controlled input, or default-value for an uncontrolled one.
const props = defineProps<{ defaultValue?: string | number }>();
const model = defineModel<string | number>();
if (model.value === undefined && props.defaultValue !== undefined) model.value = props.defaultValue;
</script>

<template>
  <input v-model="model" data-slot="input" class="form-control">
</template>
