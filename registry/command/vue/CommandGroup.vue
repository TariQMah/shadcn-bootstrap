<script setup lang="ts">
import { useId } from "vue";

defineProps<{ heading?: string }>();
const headingId = `command-group-${useId()}`;
</script>

<template>
  <div
    data-slot="command-group"
    role="group"
    class="command-group"
    :aria-labelledby="heading != null ? headingId : undefined"
  >
    <div v-if="heading != null" data-slot="command-group-heading" :id="headingId" class="command-group-heading">
      {{ heading }}
    </div>
    <slot />
  </div>
</template>
