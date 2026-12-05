<script setup lang="ts">
import { computed } from "vue";

// value: 0 to max. null or undefined = indeterminate (no aria-valuenow, empty bar).
const props = withDefaults(defineProps<{ value?: number | null; max?: number }>(), { value: undefined, max: 100 });
const determinate = computed(() => props.value != null);
const percent = computed(() =>
  props.value != null && props.max > 0 ? Math.min(100, Math.max(0, (props.value / props.max) * 100)) : 0,
);
const state = computed(() =>
  props.value == null ? "indeterminate" : props.value >= props.max ? "complete" : "loading",
);
</script>

<template>
  <div
    role="progressbar"
    aria-valuemin="0"
    :aria-valuemax="props.max"
    :aria-valuenow="determinate ? props.value ?? undefined : undefined"
    data-slot="progress"
    :data-state="state"
    class="progress"
  >
    <div data-slot="progress-indicator" class="progress-bar" :style="{ width: `${percent}%` }" />
  </div>
</template>
