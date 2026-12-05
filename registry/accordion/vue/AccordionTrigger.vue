<script setup lang="ts">
import { inject } from "vue";
import { accordionItemKey } from ".";

const item = inject(accordionItemKey, null);

// A disabled item stays shut: cancel the click (keyboard activation also arrives as one).
function onClick(event: MouseEvent) {
  if (item?.disabled.value) event.preventDefault();
}
</script>

<template>
  <summary
    data-slot="accordion-trigger"
    class="accordion-header"
    :aria-disabled="item?.disabled.value || undefined"
    :tabindex="item?.disabled.value ? -1 : undefined"
    @click="onClick"
  >
    <slot />
    <svg
      class="accordion-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </summary>
</template>
