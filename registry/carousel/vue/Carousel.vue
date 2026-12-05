<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref, useAttrs, useId } from "vue";
import { carouselKey, type CarouselApi, type CarouselOptions } from ".";

// Bootstrap's scroll-snap carousel. Slides per view: class="carousel-items-2 lg:carousel-items-3".
// Gap between slides: style="--bs-carousel-items-gap: 0.25rem". `autoplay`: true (every 5s) or ms.
const props = defineProps<{ opts?: CarouselOptions; autoplay?: boolean | number }>();
const emit = defineEmits<{ "init-api": [api: CarouselApi] }>();
const attrs = useAttrs();
const id = (attrs.id as string | undefined) ?? useId();
const loop = props.opts?.loop ?? false;
const root = ref<HTMLElement>();
let instance: CarouselApi | undefined;
let unmounted = false;

// Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
onMounted(async () => {
  const { Carousel } = await import("bootstrap");
  if (unmounted || !root.value) return;
  instance = Carousel.getOrCreateInstance(root.value);
  emit("init-api", instance);
});
onBeforeUnmount(() => {
  unmounted = true;
  instance?.dispose();
});

provide(carouselKey, { id, loop, autoplay: !!props.autoplay });
</script>

<template>
  <div
    :id="id"
    ref="root"
    data-slot="carousel"
    :data-bs-ends="loop ? 'loop' : 'stop'"
    :data-bs-autoplay="props.autoplay ? 'true' : undefined"
    :data-bs-interval="typeof props.autoplay === 'number' ? props.autoplay : undefined"
    role="region"
    aria-roledescription="carousel"
    aria-label="Carousel"
    :class="['carousel', { 'carousel-center': props.opts?.align === 'center' }]"
  >
    <slot />
  </div>
</template>
