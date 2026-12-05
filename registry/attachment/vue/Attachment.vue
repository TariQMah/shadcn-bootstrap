<script setup lang="ts">
import { attachmentVariants, type AttachmentOrientation, type AttachmentSize, type AttachmentState } from ".";

const props = withDefaults(
  defineProps<{ state?: AttachmentState; size?: AttachmentSize; orientation?: AttachmentOrientation }>(),
  { state: "done", size: "default", orientation: "horizontal" },
);
</script>

<template>
  <div
    data-slot="attachment"
    :data-state="props.state"
    :data-size="props.size"
    :data-orientation="props.orientation"
    :aria-busy="props.state === 'uploading' || props.state === 'processing' ? 'true' : undefined"
    :class="attachmentVariants({ state: props.state, size: props.size, orientation: props.orientation })"
  >
    <slot />
  </div>
</template>
