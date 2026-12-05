<script setup lang="ts">
import { inject, type Component } from "vue";
import { collapsibleKey } from ".";

// `as` renders the trigger as another element or component (e.g. :as="Button" variant="ghost");
// other attributes fall through to it.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
const collapsible = inject(collapsibleKey, null);
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? 'button' : undefined"
    data-slot="collapsible-trigger"
    :data-state="collapsible?.open.value ? 'open' : 'closed'"
    data-bs-toggle="collapse"
    :data-bs-target="`#${collapsible?.contentId}`"
    :aria-controls="collapsible?.contentId"
    :aria-expanded="collapsible?.open.value ?? false"
    :disabled="collapsible?.disabled.value || undefined"
  >
    <slot />
  </component>
</template>
