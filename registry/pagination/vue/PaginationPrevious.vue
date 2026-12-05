<script setup lang="ts">
import { buttonVariants, type ButtonSize } from "@/components/ui/button";

const props = withDefaults(defineProps<{ size?: ButtonSize }>(), { size: "default" });
</script>

<template>
  <a aria-label="Go to previous page" data-slot="pagination-link" :class="buttonVariants({ variant: 'ghost', size: props.size, class: 'pagination-previous' })">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
    <span class="d-none sm:d-block">Previous</span>
  </a>
</template>
