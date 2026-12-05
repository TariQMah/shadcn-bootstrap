<script setup lang="ts">
import { inject } from "vue";
import { radioGroupKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const group = inject(radioGroupKey, null);
</script>

<template>
  <input
    type="radio"
    data-slot="radio-group-item"
    class="radio"
    :name="group?.name.value"
    :value="props.value"
    :disabled="props.disabled || group?.disabled.value"
    :checked="group?.model.value === props.value"
    @change="group && (group.model.value = props.value)"
  >
</template>
