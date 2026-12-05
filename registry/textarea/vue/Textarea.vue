<script setup lang="ts">
// v-model for a controlled textarea, or default-value for an uncontrolled one.
const props = defineProps<{ defaultValue?: string }>();
const model = defineModel<string>();
if (model.value === undefined && props.defaultValue !== undefined) model.value = props.defaultValue;
</script>

<template>
  <textarea v-model="model" data-slot="textarea" class="form-control" />
</template>
