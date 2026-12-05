<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref, toRef, useId, watch } from "vue";
import { selectKey } from ".";

// Built on Bootstrap's single-select combobox: Bootstrap opens the list, handles the
// keyboard and fires `change.bs.combobox`; v-model (or default-value) keeps the value.
const props = defineProps<{ defaultValue?: string; name?: string; disabled?: boolean }>();
const model = defineModel<string>();
if (model.value === undefined) model.value = props.defaultValue;

const root = ref<HTMLElement>();
const label = ref<string>();
const contentId = useId();

// The trigger shows the selected option's text, read from the rendered option.
function syncLabel() {
  const value = model.value;
  const item = value === undefined ? null : root.value?.querySelector(`.menu-item[data-bs-value="${CSS.escape(value)}"]`);
  label.value = item?.textContent?.trim() || undefined;
}

function onChange(event: Event) {
  const next = (event as Event & { value?: unknown }).value;
  if (typeof next === "string") model.value = next;
}

onMounted(() => {
  syncLabel();
  root.value?.addEventListener("change.bs.combobox", onChange);
});
onBeforeUnmount(() => root.value?.removeEventListener("change.bs.combobox", onChange));
watch(model, syncLabel, { flush: "post" });

provide(selectKey, { model, label, disabled: toRef(() => props.disabled), contentId });
</script>

<template>
  <div ref="root" data-slot="select" class="select">
    <input v-if="props.name" type="hidden" :name="props.name" :value="model ?? ''" :disabled="props.disabled">
    <slot />
  </div>
</template>
