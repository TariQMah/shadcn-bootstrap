<script setup lang="ts">
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize; type?: "button" | "submit" | "reset" }>(), {
  variant: "default",
  size: "default",
  type: "submit",
});
</script>

<template>
  <button
    :type="props.type"
    data-slot="questionnaire-submit"
    :data-size="props.size"
    :data-variant="props.variant"
    :class="buttonVariants({ size: props.size, variant: props.variant, class: 'questionnaire-submit' })"
  >
    <slot>Submit</slot>
  </button>
</template>
