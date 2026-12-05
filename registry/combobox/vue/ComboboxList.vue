<script setup lang="ts">
import { inject } from "vue";
import { selectKey } from "@/components/ui/select";

const select = inject(selectKey, null);
</script>

<template>
  <div data-slot="combobox-list" :id="select?.contentId" role="listbox" class="combobox-list">
    <slot />
  </div>
</template>
