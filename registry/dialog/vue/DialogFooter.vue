<script setup lang="ts">
const props = withDefaults(defineProps<{ showCloseButton?: boolean }>(), { showCloseButton: false });
</script>

<template>
  <div data-slot="dialog-footer" class="dialog-footer">
    <slot />
    <button v-if="props.showCloseButton" type="button" data-slot="dialog-close" class="btn btn-outline" data-bs-dismiss="dialog">
      Close
    </button>
  </div>
</template>
