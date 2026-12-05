<script setup lang="ts">
import { inject } from "vue";
import { dialogKey } from ".";

const dialog = inject(dialogKey, null);
</script>

<template>
  <h2 :id="dialog ? `${dialog.id.value}-title` : undefined" data-slot="dialog-title" class="dialog-title"><slot /></h2>
</template>
