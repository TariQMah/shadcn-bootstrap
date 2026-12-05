<script setup lang="ts">
import { computed, inject } from "vue";
import { idPart, tabsKey } from ".";

const props = defineProps<{ value: string }>();
const tabs = inject(tabsKey, null);
const base = computed(() => `${tabs?.baseId ?? "tabs"}-${idPart(props.value)}`);
</script>

<template>
  <div
    data-slot="tabs-content"
    :data-value="props.value"
    :id="`${base}-content`"
    role="tabpanel"
    :aria-labelledby="`${base}-trigger`"
    tabindex="0"
    :class="['tab-pane', { active: tabs?.model.value === props.value }]"
  >
    <slot />
  </div>
</template>
