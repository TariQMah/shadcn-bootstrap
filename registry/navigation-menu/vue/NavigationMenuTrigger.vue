<script setup lang="ts">
import { navigationMenuTriggerStyle } from ".";
</script>

<!-- Bootstrap's menu.js opens the panel 6px below on click; the chevron turns while open. -->
<template>
  <button
    type="button"
    data-slot="navigation-menu-trigger"
    data-bs-toggle="menu"
    data-bs-offset="0,6"
    aria-expanded="false"
    :class="navigationMenuTriggerStyle()"
  >
    <slot />
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </button>
</template>
