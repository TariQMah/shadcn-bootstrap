<script setup lang="ts">
import { buttonVariants, type ButtonSize } from "@/components/ui/button";

const props = withDefaults(defineProps<{ isActive?: boolean; size?: ButtonSize }>(), { isActive: false, size: "icon" });
</script>

<template>
  <a
    :aria-current="props.isActive ? 'page' : undefined"
    data-slot="pagination-link"
    :data-active="props.isActive ? 'true' : undefined"
    :class="buttonVariants({ variant: props.isActive ? 'outline' : 'ghost', size: props.size })"
  >
    <slot />
  </a>
</template>
