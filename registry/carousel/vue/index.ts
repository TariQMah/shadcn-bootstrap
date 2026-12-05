import type { InjectionKey } from "vue";
import type { Carousel as BootstrapCarousel } from "bootstrap";

/** Bootstrap's Carousel instance: next(), prev(), to(index), pause(), cycle(); events slide.bs.carousel / slid.bs.carousel. */
export type CarouselApi = BootstrapCarousel;

export type CarouselOptions = {
  /** Wrap around seamlessly. Off by default: the buttons disable at each end, like shadcn. */
  loop?: boolean;
  /** "center" snaps the current slide to the middle (pair it with several slides per view). */
  align?: "start" | "center";
};

export const carouselKey: InjectionKey<{ id: string; loop: boolean; autoplay: boolean }> = Symbol("carousel");

export { default as Carousel } from "./Carousel.vue";
export { default as CarouselContent } from "./CarouselContent.vue";
export { default as CarouselItem } from "./CarouselItem.vue";
export { default as CarouselPrevious } from "./CarouselPrevious.vue";
export { default as CarouselNext } from "./CarouselNext.vue";
export { default as CarouselPlayPause } from "./CarouselPlayPause.vue";
