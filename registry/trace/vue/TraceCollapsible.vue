<script setup lang="ts">
import { Collapsible } from "@/components/ui/collapsible";

// Trace is presentational only. Status mapping is the app's responsibility.
const props = defineProps<{ defaultOpen?: boolean; disabled?: boolean }>();
// v-model:open for a controlled row, or default-open for an uncontrolled one.
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const open = defineModel<boolean | undefined>("open", { default: undefined });
if (open.value === undefined) open.value = props.defaultOpen ?? false;
</script>

<template>
  <Collapsible
    data-slot="trace-collapsible"
    class="trace-collapsible"
    v-model:open="open"
    :disabled="props.disabled"
  >
    <slot />
  </Collapsible>
</template>
