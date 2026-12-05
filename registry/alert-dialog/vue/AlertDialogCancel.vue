<script setup lang="ts">
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize }>(), {
  variant: "outline",
  size: "default",
});
</script>

<template>
  <button
    type="button"
    data-slot="alert-dialog-cancel"
    data-bs-dismiss="dialog"
    :class="buttonVariants({ variant: props.variant, size: props.size })"
  >
    <slot />
  </button>
</template>
