<script setup lang="ts">
import { inject } from "vue";
import { dialogKey } from ".";

const props = withDefaults(defineProps<{ showCloseButton?: boolean }>(), { showCloseButton: true });
const dialog = inject(dialogKey, null);
</script>

<template>
  <dialog
    :id="dialog?.id.value"
    data-slot="dialog-content"
    class="dialog"
    :aria-labelledby="dialog ? `${dialog.id.value}-title` : undefined"
    :aria-describedby="dialog ? `${dialog.id.value}-description` : undefined"
  >
    <slot />
    <button
      v-if="props.showCloseButton"
      type="button"
      data-slot="dialog-close"
      class="btn-close"
      data-bs-dismiss="dialog"
      aria-label="Close"
    />
  </dialog>
</template>
