<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { accordionKey } from ".";

// Items are native <details>: the browser opens and closes them. type="single" gives every item the
// same `name`, which makes them exclusive. v-model holds a string (single) or string[] (multiple);
// default-value for an uncontrolled accordion. `collapsible` is accepted for shadcn compatibility:
// a <details> item can always be closed again.
const props = withDefaults(
  defineProps<{
    type?: "single" | "multiple";
    defaultValue?: string | string[];
    collapsible?: boolean;
  }>(),
  { type: "single" },
);
const model = defineModel<string | string[]>();
if (model.value === undefined) model.value = props.defaultValue ?? (props.type === "multiple" ? [] : undefined);

provide(accordionKey, { type: toRef(() => props.type), name: useId(), model });
</script>

<template>
  <div data-slot="accordion" class="accordion">
    <slot />
  </div>
</template>
