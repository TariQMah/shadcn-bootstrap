"use client";

import * as React from "react";
import type { Carousel as BootstrapCarousel } from "bootstrap";
import { cn } from "@/lib/utils";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

/** Bootstrap's Carousel instance: next(), prev(), to(index), pause(), cycle(); events slide.bs.carousel / slid.bs.carousel. */
type CarouselApi = BootstrapCarousel;

type CarouselOptions = {
  /** Wrap around seamlessly. Off by default: the buttons disable at each end, like shadcn. */
  loop?: boolean;
  /** "center" snaps the current slide to the middle (pair it with several slides per view). */
  align?: "start" | "center";
};

type CarouselContextValue = { id: string; loop: boolean; autoplay: boolean };

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within a <Carousel />");
  return ctx;
}

type CarouselProps = React.ComponentProps<"div"> & {
  opts?: CarouselOptions;
  /** Advance on a timer: true (every 5s) or the delay in ms. Pauses on hover, stops on interaction. */
  autoplay?: boolean | number;
  setApi?: (api: CarouselApi) => void;
};

/**
 * Bootstrap's scroll-snap carousel. Slides per view: className="carousel-items-2 lg:carousel-items-3".
 * Gap between slides: style={{ "--bs-carousel-items-gap": "0.25rem" }}.
 */
function Carousel({ className, id, opts, autoplay, setApi, ref, ...props }: CarouselProps) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const autoId = React.useId().replace(/[^\w-]/g, "");
  const carouselId = id ?? `carousel-${autoId}`;
  const loop = opts?.loop ?? false;
  const root = React.useRef<HTMLDivElement>(null);
  const setApiRef = React.useRef(setApi);
  setApiRef.current = setApi;

  // Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    let instance: BootstrapCarousel | undefined;
    let canceled = false;
    import("bootstrap").then(({ Carousel }) => {
      if (canceled || !root.current) return;
      instance = Carousel.getOrCreateInstance(root.current);
      setApiRef.current?.(instance);
    });
    return () => {
      canceled = true;
      instance?.dispose();
    };
  }, []);

  return (
    <CarouselContext value={{ id: carouselId, loop, autoplay: !!autoplay }}>
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        id={carouselId}
        data-slot="carousel"
        data-bs-ends={loop ? "loop" : "stop"}
        data-bs-autoplay={autoplay ? "true" : undefined}
        data-bs-interval={typeof autoplay === "number" ? autoplay : undefined}
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel"
        className={cn("carousel", opts?.align === "center" && "carousel-center", className)}
        {...props}
      />
    </CarouselContext>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carousel-content" className={cn("carousel-inner", className)} {...props} />;
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("carousel-item", className)}
      {...props}
    />
  );
}

type CarouselButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function CarouselPrevious({ className, variant = "outline", size = "icon-sm", ...props }: CarouselButtonProps) {
  const { id, loop } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-previous", className)}
      data-bs-target={`#${id}`}
      data-bs-slide="prev"
      // The first slide shows first, so there is nothing before it; Bootstrap updates this as you go.
      disabled={!loop}
      {...props}
    >
      <svg {...iconProps}>
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </svg>
      <span className="visually-hidden">Previous slide</span>
    </Button>
  );
}

function CarouselNext({ className, variant = "outline", size = "icon-sm", ...props }: CarouselButtonProps) {
  const { id } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-next", className)}
      data-bs-target={`#${id}`}
      data-bs-slide="next"
      {...props}
    >
      <svg {...iconProps}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
      <span className="visually-hidden">Next slide</span>
    </Button>
  );
}

/**
 * Bootstrap's play/pause toggle for `autoplay` (WCAG 2.2.2). Place it inside <Carousel>: the plugin
 * toggles `.paused` on it and swaps aria-label between data-bs-play-label and data-bs-pause-label.
 */
function CarouselPlayPause({ className, variant = "outline", size = "icon-sm", ...props }: CarouselButtonProps) {
  const { id, autoplay } = useCarousel();
  return (
    <Button
      data-slot="carousel-play-pause"
      variant={variant}
      size={size}
      type="button"
      className={cn("carousel-control-play-pause carousel-play-pause", !autoplay && "paused", className)}
      data-bs-target={`#${id}`}
      data-bs-play-label="Play slides"
      data-bs-pause-label="Pause slides"
      aria-label={autoplay ? "Pause slides" : "Play slides"}
      {...props}
    >
      <svg {...iconProps} className="carousel-pause-icon">
        <rect x="14" y="4" width="4" height="16" rx="1" />
        <rect x="6" y="4" width="4" height="16" rx="1" />
      </svg>
      <svg {...iconProps} className="carousel-play-icon">
        <polygon points="6 3 20 12 6 21 6 3" />
      </svg>
    </Button>
  );
}

export { type CarouselApi, Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselPlayPause, useCarousel };
