<script setup lang="ts">
import { inject } from "vue";
import { dialogKey } from ".";

const dialog = inject(dialogKey, null);
</script>

<template>
  <p :id="dialog ? `${dialog.id.value}-description` : undefined" data-slot="dialog-description" class="dialog-description"><slot /></p>
</template>
