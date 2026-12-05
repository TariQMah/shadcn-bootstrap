<script setup lang="ts">
import { Select } from "@/components/ui/select";

// shadcn's combobox pattern on Bootstrap's searchable combobox: the same root as Select.
const props = defineProps<{ defaultValue?: string; name?: string; disabled?: boolean }>();
const model = defineModel<string>();
</script>

<template>
  <Select v-model="model" :default-value="props.defaultValue" :name="props.name" :disabled="props.disabled" data-slot="combobox">
    <slot />
  </Select>
</template>
