<script setup lang="ts">
defineOptions({ inheritAttrs: false });
</script>

<template>
  <input type="text" autocomplete="off" data-slot="combobox-control-input" class="form-ghost combobox-input" v-bind="$attrs">
</template>
