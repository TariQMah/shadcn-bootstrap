<script setup lang="ts">
import { inject } from "vue";
import { selectGroupKey } from ".";

const id = inject(selectGroupKey, undefined);
</script>

<template>
  <div data-slot="select-label" :id="id" class="menu-header">
    <slot />
  </div>
</template>
