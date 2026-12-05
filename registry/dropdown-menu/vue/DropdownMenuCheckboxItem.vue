<script setup lang="ts">
// v-model for a controlled item, or default-checked for an uncontrolled one.
const props = defineProps<{ defaultChecked?: boolean; disabled?: boolean }>();
// `default: undefined` keeps an absent v-model undefined (Vue casts absent Boolean props to false).
const checked = defineModel<boolean | undefined>({ default: undefined });
if (checked.value === undefined) checked.value = props.defaultChecked ?? false;
</script>

<template>
  <button
    type="button"
    data-slot="dropdown-menu-checkbox-item"
    role="menuitemcheckbox"
    :aria-checked="checked ? 'true' : 'false'"
    class="menu-item"
    :disabled="props.disabled"
    @click="checked = !checked"
  >
    <span class="menu-item-indicator">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
    <slot />
  </button>
</template>
