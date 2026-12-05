<script setup lang="ts">
// v-model for a controlled checkbox, or default-checked for an uncontrolled one.
const props = defineProps<{ defaultChecked?: boolean; indeterminate?: boolean }>();
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const checked = defineModel<boolean | undefined>({ default: undefined });
if (checked.value === undefined) checked.value = props.defaultChecked ?? false;
</script>

<template>
  <input
    v-model="checked"
    type="checkbox"
    data-slot="checkbox"
    class="check"
    :indeterminate="props.indeterminate"
  >
</template>
