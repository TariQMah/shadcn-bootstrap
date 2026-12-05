<script setup lang="ts">
import { messageVariants, type MessageAlign } from ".";

const props = withDefaults(defineProps<{ align?: MessageAlign }>(), { align: "start" });
</script>

<template>
  <div data-slot="message" :data-align="props.align" :class="messageVariants({ align: props.align })">
    <slot />
  </div>
</template>
