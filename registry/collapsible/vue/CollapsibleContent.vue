<script setup lang="ts">
import { inject } from "vue";
import { collapsibleKey } from ".";

const collapsible = inject(collapsibleKey, null);
</script>

<template>
  <div
    :id="collapsible?.contentId"
    data-slot="collapsible-content"
    :data-state="collapsible?.open.value ? 'open' : 'closed'"
    :class="['collapse', { show: collapsible?.open.value }]"
  >
    <slot />
  </div>
</template>
