<script setup lang="ts">
// A ghost icon button marked with data-code-block-copy. It doesn't copy by itself: add @click
// (or one delegated listener for the page) that writes `value` to the clipboard.
import { buttonVariants } from "@/components/ui/button";

const props = defineProps<{ value?: string }>();
</script>

<template>
  <button
    type="button"
    aria-label="Copy"
    data-slot="code-block-copy-button"
    :data-code-block-copy="props.value ?? ''"
    :class="buttonVariants({ variant: 'ghost', size: 'icon', class: 'btn-xs' })"
  >
    <slot>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
    </slot>
  </button>
</template>
