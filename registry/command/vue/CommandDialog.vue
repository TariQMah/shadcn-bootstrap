<script setup lang="ts">
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Must sit inside <Dialog> (with a DialogTrigger). No cmdk; the app filters the list.
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    showCloseButton?: boolean;
  }>(),
  {
    title: "Command Palette",
    description: "Search for a command to run...",
    showCloseButton: true,
  },
);
</script>

<template>
  <DialogContent data-slot="command-dialog" class="command-dialog" :show-close-button="showCloseButton">
    <DialogHeader class="visually-hidden">
      <DialogTitle>{{ title }}</DialogTitle>
      <DialogDescription>{{ description }}</DialogDescription>
    </DialogHeader>
    <div data-slot="command" class="command">
      <slot />
    </div>
  </DialogContent>
</template>
