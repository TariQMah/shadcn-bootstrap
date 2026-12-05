import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, output } from "@angular/core";
import type { Carousel as BootstrapCarousel } from "bootstrap";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";

/** Bootstrap's Carousel instance: next(), prev(), to(index), pause(), cycle(); events slide.bs.carousel / slid.bs.carousel. */
export type CarouselApi = BootstrapCarousel;

export type CarouselOptions = {
  /** Wrap around seamlessly. Off by default: the buttons disable at each end, like shadcn. */
  loop?: boolean;
  /** "center" snaps the current slide to the middle (pair it with several slides per view). */
  align?: "start" | "center";
};

let nextId = 0;

/**
 * <sb-carousel class="carousel-items-2 lg:carousel-items-3" (api)="api = $event">
 *   <sb-carousel-content>
 *     <sb-carousel-item>…</sb-carousel-item>
 *   </sb-carousel-content>
 *   <button sbCarouselPrevious></button>
 *   <button sbCarouselNext></button>
 *   <button sbCarouselPlayPause></button>
 * </sb-carousel>
 * Bootstrap's scroll-snap carousel; its Carousel plugin (loaded client-side after render) drives the
 * buttons, arrow keys, autoplay and the disabled ends. Gap between slides: style="--bs-carousel-items-gap: 0.25rem".
 */
@Component({
  selector: "sb-carousel",
  host: {
    class: "carousel",
    "data-slot": "carousel",
    role: "region",
    "aria-roledescription": "carousel",
    "[id]": "id",
    "[attr.aria-label]": "ariaLabel()",
    "[attr.data-bs-ends]": "loop() ? 'loop' : 'stop'",
    "[attr.data-bs-autoplay]": "autoplay() ? 'true' : null",
    "[attr.data-bs-interval]": "typeof autoplay() === 'number' ? autoplay() : null",
    "[class.carousel-center]": "opts()?.align === 'center'",
  },
  template: "<ng-content />",
})
export class SbCarousel {
  readonly opts = input<CarouselOptions>();
  /** true (every 5s) or the delay in ms. Pauses on hover, stops on interaction. */
  readonly autoplay = input<boolean | number>(false);
  readonly api = output<CarouselApi>();
  readonly ariaLabel = input("Carousel", { alias: "aria-label" });
  readonly loop = computed(() => this.opts()?.loop ?? false);
  readonly id: string;

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    this.id = el.id || `sb-carousel-${nextId++}`;
    let instance: BootstrapCarousel | undefined;
    let destroyed = false;
    afterNextRender(async () => {
      const { Carousel } = await import("bootstrap");
      if (destroyed) return;
      instance = Carousel.getOrCreateInstance(el);
      this.api.emit(instance);
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

@Component({ selector: "sb-carousel-content", host: { class: "carousel-inner", "data-slot": "carousel-content" }, template: "<ng-content />" })
export class SbCarouselContent {}

@Component({
  selector: "sb-carousel-item",
  host: { class: "carousel-item", "data-slot": "carousel-item", role: "group", "aria-roledescription": "slide" },
  template: "<ng-content />",
})
export class SbCarouselItem {}

@Component({
  selector: "button[sbCarouselPrevious]",
  host: {
    type: "button",
    "data-slot": "carousel-previous",
    "data-bs-slide": "prev",
    "[class]": "classes()",
    "[attr.data-bs-target]": "'#' + carousel.id",
    // The first slide shows first; Bootstrap updates `disabled` as you go.
    "[disabled]": "!carousel.loop()",
  },
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg><span class="visually-hidden">Previous slide</span>`,
})
export class SbCarouselPrevious {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  protected readonly classes = computed(() => `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-previous`);
}

@Component({
  selector: "button[sbCarouselNext]",
  host: {
    type: "button",
    "data-slot": "carousel-next",
    "data-bs-slide": "next",
    "[class]": "classes()",
    "[attr.data-bs-target]": "'#' + carousel.id",
  },
  template: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg><span class="visually-hidden">Next slide</span>`,
})
export class SbCarouselNext {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  protected readonly classes = computed(() => `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-next`);
}

/**
 * Bootstrap's play/pause toggle for `autoplay` (WCAG 2.2.2). Place it inside <sb-carousel>: the plugin
 * toggles `.paused` on it and swaps aria-label between data-bs-play-label and data-bs-pause-label.
 */
@Component({
  selector: "button[sbCarouselPlayPause]",
  host: {
    type: "button",
    "data-slot": "carousel-play-pause",
    "data-bs-play-label": "Play slides",
    "data-bs-pause-label": "Pause slides",
    "[class]": "classes()",
    "[attr.data-bs-target]": "'#' + carousel.id",
    "[attr.aria-label]": "carousel.autoplay() ? 'Pause slides' : 'Play slides'",
  },
  template: `<svg class="carousel-pause-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1" /><rect x="6" y="4" width="4" height="16" rx="1" /></svg><svg class="carousel-play-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3" /></svg>`,
})
export class SbCarouselPlayPause {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly carousel = inject(SbCarousel);
  // The initial state only: once loaded, the plugin owns `.paused` and the label.
  protected readonly classes = computed(
    () =>
      `${buttonVariants({ variant: this.variant(), size: this.size() })} carousel-control-play-pause carousel-play-pause${this.carousel.autoplay() ? "" : " paused"}`,
  );
}

export const SbCarouselImports = [SbCarousel, SbCarouselContent, SbCarouselItem, SbCarouselPrevious, SbCarouselNext, SbCarouselPlayPause] as const;
