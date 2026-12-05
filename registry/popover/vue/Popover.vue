<script setup lang="ts">
import { provide, useId } from "vue";
import { popoverKey } from ".";

// A native popover: the browser opens it from the trigger's popovertarget, closes it on
// Escape or an outside click, and CSS anchor positioning places it next to the trigger.
// PopoverContent must come straight after PopoverTrigger.
const props = defineProps<{ id?: string }>();
provide(popoverKey, props.id ?? `popover-${useId()}`);
</script>

<template>
  <slot />
</template>
