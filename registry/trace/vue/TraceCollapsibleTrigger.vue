<script setup lang="ts">
import type { Component } from "vue";
import { CollapsibleTrigger } from "@/components/ui/collapsible";

withDefaults(defineProps<{ as?: string | Component }>(), { as: "button" });
</script>

<template>
  <CollapsibleTrigger
    data-slot="trace-collapsible-trigger"
    class="trace-collapsible-trigger"
    :as="as"
  >
    <slot />
    <span data-slot="trace-icon" aria-hidden="true" class="trace-icon collapsible-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </span>
  </CollapsibleTrigger>
</template>
