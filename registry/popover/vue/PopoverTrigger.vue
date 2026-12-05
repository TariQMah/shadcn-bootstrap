<script setup lang="ts">
import { inject, type Component } from "vue";
import { popoverKey } from ".";

// `as` renders another element or component as the trigger: <PopoverTrigger :as="Button" variant="outline">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const id = inject(popoverKey);
</script>

<template>
  <component :is="props.as" data-slot="popover-trigger" :type="props.as === 'button' ? 'button' : undefined" :popovertarget="id">
    <slot />
  </component>
</template>
