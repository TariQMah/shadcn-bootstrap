<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from "vue";
import type { Tab as BootstrapTab } from "bootstrap";
import { idPart, tabsKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const tabs = inject(tabsKey, null);
const base = computed(() => `${tabs?.baseId ?? "tabs"}-${idPart(props.value)}`);
const active = computed(() => tabs?.model.value === props.value);

// Bootstrap only creates Tab instances on click (or for active tabs at page load), and the
// keyboard handler lives on the instance. Its JS is ESM and reads `document`: load it after mount.
const trigger = ref<HTMLButtonElement>();
let instance: BootstrapTab | undefined;
let unmounted = false;
onMounted(async () => {
  const { Tab } = await import("bootstrap");
  if (unmounted || !trigger.value) return;
  instance = Tab.getOrCreateInstance(trigger.value);
});
onBeforeUnmount(() => {
  unmounted = true;
  instance?.dispose();
});
</script>

<template>
  <button
    ref="trigger"
    type="button"
    data-slot="tabs-trigger"
    :data-value="props.value"
    :id="`${base}-trigger`"
    data-bs-toggle="tab"
    :data-bs-target="`#${base}-content`"
    role="tab"
    :aria-controls="`${base}-content`"
    :aria-selected="active"
    :tabindex="active ? undefined : -1"
    :disabled="props.disabled"
    :class="['nav-link', { active }]"
  >
    <slot />
  </button>
</template>
