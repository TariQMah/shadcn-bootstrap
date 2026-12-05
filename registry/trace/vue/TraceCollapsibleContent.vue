<script setup lang="ts">
import { CollapsibleContent } from "@/components/ui/collapsible";
</script>

<template>
  <CollapsibleContent data-slot="trace-collapsible-content" class="trace-collapsible-content">
    <slot />
  </CollapsibleContent>
</template>
