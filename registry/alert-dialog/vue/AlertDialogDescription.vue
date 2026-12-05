<script setup lang="ts">
import { inject } from "vue";
import { alertDialogKey } from ".";

const dialog = inject(alertDialogKey, null);
</script>

<template>
  <p :id="dialog ? `${dialog.id.value}-description` : undefined" data-slot="alert-dialog-description" class="dialog-description">
    <slot />
  </p>
</template>
