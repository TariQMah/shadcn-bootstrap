<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref, toRef, useId } from "vue";
import { idPart, tabsKey } from ".";

// Bootstrap's tab plugin switches panes on click; each TabsTrigger creates its Tab instance on
// mount, which binds the arrow, Home and End keys. v-model follows it.
const props = withDefaults(defineProps<{ defaultValue?: string; orientation?: "horizontal" | "vertical" }>(), {
  orientation: "horizontal",
});
const model = defineModel<string>();
if (model.value === undefined) model.value = props.defaultValue;

const root = ref<HTMLElement>();
const baseId = `tabs-${idPart(useId())}`;

function onShown(event: Event) {
  const trigger = event.target as HTMLElement;
  const next = trigger.dataset.value;
  if (trigger.closest("[data-slot=tabs]") === root.value && next !== undefined) model.value = next;
}

onMounted(() => root.value?.addEventListener("shown.bs.tab", onShown));
onBeforeUnmount(() => root.value?.removeEventListener("shown.bs.tab", onShown));

provide(tabsKey, { baseId, model, orientation: toRef(() => props.orientation) });
</script>

<template>
  <div
    ref="root"
    data-slot="tabs"
    :data-orientation="props.orientation"
    :class="['tabs', { 'tabs-vertical': props.orientation === 'vertical' }]"
  >
    <slot />
  </div>
</template>
