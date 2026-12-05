<script setup lang="ts">
import type { ButtonSize, ButtonVariant } from "@/components/ui/button";
import { attachmentActionVariants } from ".";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize }>(), {
  variant: "ghost",
  size: "icon-sm",
});
</script>

<template>
  <button
    type="button"
    data-slot="attachment-action"
    :class="attachmentActionVariants({ variant: props.variant, size: props.size })"
  >
    <slot />
  </button>
</template>
