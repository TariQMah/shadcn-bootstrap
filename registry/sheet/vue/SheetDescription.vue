<script setup lang="ts">
import { inject } from "vue";
import { sheetKey } from ".";

const sheet = inject(sheetKey, null);
</script>

<template>
  <p :id="sheet ? `${sheet.id.value}-description` : undefined" data-slot="sheet-description" class="drawer-description">
    <slot />
  </p>
</template>
