<script setup lang="ts">
import { provide, toRef, useId } from "vue";
import { dialogKey } from ".";

// Renders no element. Bootstrap's Dialog plugin opens and closes the content; pass `id` to
// open it from script: bootstrap.Dialog.getOrCreateInstance("#id").show().
const props = defineProps<{ id?: string }>();
const generated = `dialog-${useId()}`;
provide(dialogKey, { id: toRef(() => props.id ?? generated) });
</script>

<template>
  <slot />
</template>
