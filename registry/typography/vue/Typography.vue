<script setup lang="ts">
// A .prose container: plain h1 to h4, p, a, blockquote, lists, tables and inline code inside it get
// shadcn's typography. as="article" renders another element.
const props = withDefaults(defineProps<{ as?: string }>(), { as: "div" });
</script>

<template>
  <component :is="props.as" data-slot="typography" class="prose"><slot /></component>
</template>
