<script setup lang="ts">
import { inject } from "vue";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { carouselKey } from ".";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize }>(), {
  variant: "outline",
  size: "icon-sm",
});
const carousel = inject(carouselKey, null);
// The first slide shows first, so there is nothing before it; Bootstrap updates `disabled` as you go.
// (Bound as an attribute: <Button> passes it through to its <button>.)
const initial: Record<string, unknown> = { disabled: !carousel?.loop };
</script>

<template>
  <Button
    data-slot="carousel-previous"
    type="button"
    :variant="props.variant"
    :size="props.size"
    class="carousel-previous"
    :data-bs-target="`#${carousel?.id}`"
    data-bs-slide="prev"
    v-bind="initial"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
    <span class="visually-hidden">Previous slide</span>
  </Button>
</template>
