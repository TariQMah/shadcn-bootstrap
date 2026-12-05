<script setup lang="ts">
import { inject } from "vue";
import { dropdownMenuRadioGroupKey } from ".";

const props = defineProps<{ value: string; disabled?: boolean }>();
const group = inject(dropdownMenuRadioGroupKey, null);
</script>

<template>
  <button
    type="button"
    data-slot="dropdown-menu-radio-item"
    role="menuitemradio"
    :value="props.value"
    :aria-checked="group?.model.value === props.value ? 'true' : 'false'"
    class="menu-item"
    :disabled="props.disabled"
    @click="group && (group.model.value = props.value)"
  >
    <span class="menu-item-indicator">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
    </span>
    <slot />
  </button>
</template>
