<script setup lang="ts">
import { computed, inject, provide, toRef } from "vue";
import { accordionItemKey, accordionKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const accordion = inject(accordionKey, null);
provide(accordionItemKey, { disabled: toRef(() => props.disabled) });

const open = computed(() => {
  const v = accordion?.model.value;
  return Array.isArray(v) ? v.includes(props.value) : v === props.value;
});

function onToggle(event: Event) {
  if (!accordion) return;
  const isOpen = (event.target as HTMLDetailsElement).open;
  if (isOpen === open.value) return;
  const current = accordion.model.value;
  if (accordion.type.value === "multiple") {
    const list = Array.isArray(current) ? current.filter((v) => v !== props.value) : [];
    accordion.model.value = isOpen ? [...list, props.value] : list;
  } else if (isOpen) {
    accordion.model.value = props.value;
  } else if (current === props.value) {
    accordion.model.value = "";
  }
}
</script>

<template>
  <details
    data-slot="accordion-item"
    class="accordion-item"
    :name="accordion?.type.value === 'single' ? accordion.name : undefined"
    :open="open"
    @toggle="onToggle"
  >
    <slot />
  </details>
</template>
