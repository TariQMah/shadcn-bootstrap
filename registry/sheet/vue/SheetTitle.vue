<script setup lang="ts">
import { inject } from "vue";
import { sheetKey } from ".";

const sheet = inject(sheetKey, null);
</script>

<template>
  <h2 :id="sheet ? `${sheet.id.value}-title` : undefined" data-slot="sheet-title" class="drawer-title"><slot /></h2>
</template>
