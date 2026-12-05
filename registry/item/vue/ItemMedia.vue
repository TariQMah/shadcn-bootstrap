<script setup lang="ts">
import { itemMediaVariants, type ItemMediaVariant } from ".";

const props = withDefaults(defineProps<{ variant?: ItemMediaVariant }>(), { variant: "default" });
</script>

<template>
  <div data-slot="item-media" :data-variant="props.variant" :class="itemMediaVariants({ variant: props.variant })">
    <slot />
  </div>
</template>
