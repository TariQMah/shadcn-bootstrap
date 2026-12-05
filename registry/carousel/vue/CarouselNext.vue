<script setup lang="ts">
import { inject } from "vue";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { carouselKey } from ".";

const props = withDefaults(defineProps<{ variant?: ButtonVariant; size?: ButtonSize }>(), {
  variant: "outline",
  size: "icon-sm",
});
const carousel = inject(carouselKey, null);
</script>

<template>
  <Button
    data-slot="carousel-next"
    type="button"
    :variant="props.variant"
    :size="props.size"
    class="carousel-next"
    :data-bs-target="`#${carousel?.id}`"
    data-bs-slide="next"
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
    <span class="visually-hidden">Next slide</span>
  </Button>
</template>
