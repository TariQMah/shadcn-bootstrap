<script setup lang="ts">
import { toggleVariants, type ToggleSize, type ToggleVariant } from ".";

// v-model:pressed for a controlled toggle, or default-pressed for an uncontrolled one.
const props = withDefaults(defineProps<{ variant?: ToggleVariant; size?: ToggleSize; defaultPressed?: boolean }>(), {
  variant: "default",
  size: "default",
});
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const pressed = defineModel<boolean | undefined>("pressed", { default: undefined });
if (pressed.value === undefined) pressed.value = props.defaultPressed ?? false;
</script>

<template>
  <button
    type="button"
    data-slot="toggle"
    :aria-pressed="pressed"
    :class="toggleVariants({ variant: props.variant, size: props.size })"
    @click="pressed = !pressed"
  >
    <slot />
  </button>
</template>
