<script setup lang="ts">
// Sits on top of AvatarFallback; hidden if it fails to load, so the fallback shows.
import { ref } from "vue";

const failed = ref(false);
</script>

<template>
  <img
    data-slot="avatar-image"
    class="avatar-img"
    :hidden="failed || undefined"
    @error="failed = true"
    @load="failed = false"
  >
</template>
