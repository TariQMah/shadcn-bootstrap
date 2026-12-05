<script setup lang="ts">
import { computed, inject } from "vue";
import { toggleVariants, type ToggleSize, type ToggleVariant } from "@/components/ui/toggle";
import { toggleGroupKey } from ".";

const props = defineProps<{
  value: string;
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
  ariaLabel?: string;
}>();
const group = inject(toggleGroupKey, null);
const multiple = computed(() => group?.type.value === "multiple");
const checked = computed(() => {
  const v = group?.model.value;
  return Array.isArray(v) ? v.includes(props.value) : v === props.value;
});

function onChange(event: Event) {
  if (!group) return;
  const on = (event.target as HTMLInputElement).checked;
  if (multiple.value) {
    const current = Array.isArray(group.model.value) ? group.model.value : [];
    group.model.value = on ? [...current, props.value] : current.filter((v) => v !== props.value);
  } else if (on) {
    group.model.value = props.value;
  }
}
</script>

<template>
  <label
    data-slot="toggle-group-item"
    :class="[toggleVariants({ variant: props.variant ?? group?.variant.value, size: props.size ?? group?.size.value }), 'btn-check']"
  >
    <input
      :type="multiple ? 'checkbox' : 'radio'"
      :name="group?.name.value"
      :value="props.value"
      :aria-label="props.ariaLabel"
      :disabled="props.disabled || group?.disabled.value"
      :checked="checked"
      @change="onChange"
    >
    <slot />
  </label>
</template>
