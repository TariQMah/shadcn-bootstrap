<script setup lang="ts">
import { avatarSizes, type AvatarSize } from ".";

const props = withDefaults(defineProps<{ size?: AvatarSize }>(), { size: "default" });
</script>

<template>
  <span data-slot="avatar" :data-size="props.size" :class="['avatar', avatarSizes[props.size]]">
    <slot />
  </span>
</template>
