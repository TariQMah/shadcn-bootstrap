<script setup lang="ts">
import { traceLineVariants, type TraceLineStatus } from ".";

defineProps<{ status?: TraceLineStatus }>();

// Color and motion alone don't reach screen readers, so the status is also read out.
const statusLabels: Record<TraceLineStatus, string> = { running: "Running", error: "Failed", pending: "Pending" };
</script>

<template>
  <span
    data-slot="trace-line"
    :data-status="status"
    :class="traceLineVariants({ status })"
  >
    <span v-if="status" class="visually-hidden">{{ statusLabels[status] }}</span>
    <slot />
  </span>
</template>
