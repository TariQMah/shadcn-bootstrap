<script setup lang="ts">
import type { Component } from "vue";

// `as` renders another element or component as the trigger: <HoverCardTrigger :as="Button" variant="link">.
const props = withDefaults(defineProps<{ as?: string | Component }>(), { as: "a" });
</script>

<template>
  <component :is="props.as" data-slot="hover-card-trigger" class="hover-card-trigger"><slot /></component>
</template>
