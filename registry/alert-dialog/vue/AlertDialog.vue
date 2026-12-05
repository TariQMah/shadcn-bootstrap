<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { alertDialogKey } from ".";

// Renders no element. Bootstrap's Dialog plugin opens and closes the content; pass `id` to
// open it from script: bootstrap.Dialog.getOrCreateInstance("#id").show().
const props = defineProps<{ id?: string }>();
const generated = `alert-dialog-${useId()}`;
provide(alertDialogKey, { id: toRef(() => props.id ?? generated) });
</script>

<template>
  <slot />
</template>
