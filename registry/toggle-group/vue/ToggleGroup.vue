<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import type { ToggleSize, ToggleVariant } from "@/components/ui/toggle";
import { toggleGroupKey } from ".";

// Items are radios (type="single") or checkboxes (type="multiple"), so the group works in forms.
// v-model holds a string (single) or string[] (multiple); default-value for an uncontrolled group.
const props = withDefaults(
  defineProps<{
    type?: "single" | "multiple";
    name?: string;
    defaultValue?: string | string[];
    variant?: ToggleVariant;
    size?: ToggleSize;
    disabled?: boolean;
    /** Gap between items in 0.25rem steps. 0 joins them into one control. */
    spacing?: number;
  }>(),
  { type: "single", spacing: 2 },
);
const model = defineModel<string | string[]>();
if (model.value === undefined) model.value = props.defaultValue ?? (props.type === "multiple" ? [] : undefined);
const id = useId();

provide(toggleGroupKey, {
  type: toRef(() => props.type),
  name: toRef(() => props.name ?? id),
  variant: toRef(() => props.variant),
  size: toRef(() => props.size),
  disabled: toRef(() => props.disabled),
  model,
});
</script>

<template>
  <div
    data-slot="toggle-group"
    :data-spacing="props.spacing"
    :role="props.type === 'single' ? 'radiogroup' : 'group'"
    :class="[{ 'btn-group': props.spacing === 0 }, 'toggle-group']"
    :style="props.spacing !== 0 && props.spacing !== 2 ? { '--sb-toggle-group-spacing': props.spacing } : undefined"
  >
    <slot />
  </div>
</template>
