<script setup lang="ts">
import { inject } from "vue";
import { alertDialogKey } from ".";

const dialog = inject(alertDialogKey, null);
</script>

<template>
  <h2 :id="dialog ? `${dialog.id.value}-title` : undefined" data-slot="alert-dialog-title" class="dialog-title"><slot /></h2>
</template>
