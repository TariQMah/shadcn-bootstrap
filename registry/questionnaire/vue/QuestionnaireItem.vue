<script setup lang="ts">
withDefaults(defineProps<{ invalid?: boolean; multiple?: boolean; disabled?: boolean }>(), {
  invalid: false,
  multiple: false,
  disabled: false,
});
</script>

<template>
  <fieldset
    data-slot="questionnaire-item"
    class="questionnaire-item"
    :data-invalid="invalid || undefined"
    :data-multiple="multiple || undefined"
    :disabled="disabled || undefined"
  >
    <slot />
  </fieldset>
</template>
