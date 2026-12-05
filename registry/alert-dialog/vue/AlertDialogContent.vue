<script setup lang="ts">
import { inject } from "vue";
import { alertDialogKey } from ".";

// data-bs-backdrop="static": a click outside doesn't close it. Escape, Cancel and Action do.
const props = withDefaults(defineProps<{ size?: "default" | "sm" }>(), { size: "default" });
const dialog = inject(alertDialogKey, null);
</script>

<template>
  <dialog
    :id="dialog?.id.value"
    data-slot="alert-dialog-content"
    :data-size="props.size"
    role="alertdialog"
    data-bs-backdrop="static"
    :class="['dialog alert-dialog', { 'dialog-sm': props.size === 'sm' }]"
    :aria-labelledby="dialog ? `${dialog.id.value}-title` : undefined"
    :aria-describedby="dialog ? `${dialog.id.value}-description` : undefined"
  >
    <slot />
  </dialog>
</template>
