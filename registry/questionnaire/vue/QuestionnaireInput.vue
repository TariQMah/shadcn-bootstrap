<script setup lang="ts">
const model = defineModel<string | number>();
withDefaults(defineProps<{ type?: string }>(), { type: "text" });
</script>

<template>
  <input v-model="model" data-slot="questionnaire-input" class="form-control questionnaire-input" :type="type" />
</template>
