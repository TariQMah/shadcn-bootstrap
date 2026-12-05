<script setup lang="ts">
import { buttonVariants } from "@/components/ui/button";

// Sonner's action button. Closes the toast after its click handler.
const classes = buttonVariants({ size: "sm", class: "toast-action" });
</script>

<template>
  <button type="button" data-slot="toast-action" data-bs-dismiss="toast" :class="classes"><slot /></button>
</template>
