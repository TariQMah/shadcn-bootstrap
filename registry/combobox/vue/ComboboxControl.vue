<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { Combobox } from "bootstrap";

// Alpha 2 editable / multiple field (replaces Chip input). Follow it with a
// <ComboboxControlList> of <ComboboxControlItem>s; Bootstrap renders the selected ones as chips.
withDefaults(
  defineProps<{
    name?: string;
    multiple?: boolean;
    allowCustom?: boolean;
    class?: string;
  }>(),
  { multiple: false, allowCustom: false },
);

const root = ref<HTMLElement | null>(null);
let instance: Combobox | undefined;
let unmounted = false;

// Bootstrap only sets up the comboboxes that exist when the page loads, or on a click. Start it
// here so the chips, the form field and the keyboard work in a control rendered later.
onMounted(async () => {
  const { Combobox } = await import("bootstrap");
  if (!unmounted && root.value) instance = Combobox.getOrCreateInstance(root.value);
});
onBeforeUnmount(() => {
  unmounted = true;
  instance?.dispose();
});
</script>

<template>
  <div
    ref="root"
    data-slot="combobox-control"
    class="combobox-control"
    :class="$props.class"
    data-bs-toggle="combobox"
    :data-bs-name="name"
    :data-bs-multiple="multiple ? 'true' : undefined"
    :data-bs-allow-custom="allowCustom ? 'true' : undefined"
  >
    <slot />
  </div>
</template>
