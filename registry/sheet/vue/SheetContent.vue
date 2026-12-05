<script setup lang="ts">
import { inject } from "vue";
import { sheetKey, sheetSides, type SheetSide } from ".";

const props = withDefaults(defineProps<{ side?: SheetSide; showCloseButton?: boolean }>(), {
  side: "right",
  showCloseButton: true,
});
// Labelled by its SheetTitle (required) and described by its SheetDescription (optional).
const sheet = inject(sheetKey, null);
</script>

<template>
  <dialog
    :id="sheet?.id.value"
    data-slot="sheet-content"
    :data-side="props.side"
    :class="['drawer sheet', sheetSides[props.side]]"
    :aria-labelledby="sheet ? `${sheet.id.value}-title` : undefined"
    :aria-describedby="sheet ? `${sheet.id.value}-description` : undefined"
  >
    <slot />
    <button
      v-if="props.showCloseButton"
      type="button"
      data-slot="sheet-close"
      class="btn-close"
      data-bs-dismiss="drawer"
      aria-label="Close"
    />
  </dialog>
</template>
