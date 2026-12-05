<script setup lang="ts">
import { computed, inject } from "vue";
import { drawerKey, drawerPlacements } from ".";

const drawer = inject(drawerKey, null);
const direction = computed(() => drawer?.direction.value ?? "bottom");
</script>

<template>
  <dialog
    :id="drawer?.id.value"
    data-slot="drawer-content"
    :data-direction="direction"
    :class="['drawer', drawerPlacements[direction]]"
    :aria-labelledby="drawer ? `${drawer.id.value}-title` : undefined"
    :aria-describedby="drawer ? `${drawer.id.value}-description` : undefined"
  >
    <div class="drawer-handle" aria-hidden="true" />
    <slot />
  </dialog>
</template>
