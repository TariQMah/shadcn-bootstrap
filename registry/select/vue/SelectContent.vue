<script setup lang="ts">
import { inject } from "vue";
import { selectKey } from ".";

const select = inject(selectKey, null);
</script>

<template>
  <div data-slot="select-content" :id="select?.contentId" role="listbox" class="menu select-content">
    <slot />
  </div>
</template>
