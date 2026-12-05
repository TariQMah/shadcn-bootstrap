<script setup lang="ts">
import { inject } from "vue";
import { drawerKey } from ".";

const drawer = inject(drawerKey, null);
</script>

<template>
  <p :id="drawer ? `${drawer.id.value}-description` : undefined" data-slot="drawer-description" class="drawer-description">
    <slot />
  </p>
</template>
