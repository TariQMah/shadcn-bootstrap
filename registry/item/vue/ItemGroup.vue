<script setup lang="ts">
import { provide } from "vue";
import { itemGroupKey } from ".";

// Items inside render role="listitem".
provide(itemGroupKey, true);
</script>

<template>
  <div role="list" data-slot="item-group" class="item-group"><slot /></div>
</template>
