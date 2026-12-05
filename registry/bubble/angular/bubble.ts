import { Component, ElementRef, computed, inject, input } from "@angular/core";

const variants = {
  default: "",
  secondary: "bubble-secondary",
  muted: "bubble-muted",
  tinted: "bubble-tinted",
  outline: "bubble-outline",
  ghost: "bubble-ghost",
  destructive: "bubble-destructive",
} as const;

const aligns = {
  start: "",
  end: "bubble-end",
} as const;

export type BubbleVariant = keyof typeof variants;
export type BubbleAlign = keyof typeof aligns;
export type BubbleReactionsSide = "top" | "bottom";
export type BubbleReactionsAlign = "start" | "end";

export function bubbleVariants({
  variant = "default",
  align = "start",
}: { variant?: BubbleVariant; align?: BubbleAlign } = {}) {
  return ["bubble", variants[variant], aligns[align]].filter(Boolean).join(" ");
}

@Component({ selector: "sb-bubble-group", host: { class: "bubble-group", "data-slot": "bubble-group" }, template: "<ng-content />" })
export class SbBubbleGroup {}

/** <sb-bubble variant="muted" align="end"> */
@Component({
  selector: "sb-bubble",
  host: {
    "data-slot": "bubble",
    "[attr.data-variant]": "variant()",
    "[attr.data-align]": "align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbBubble {
  readonly variant = input<BubbleVariant>("default");
  readonly align = input<BubbleAlign>("start");
  protected readonly classes = computed(() => bubbleVariants({ variant: this.variant(), align: this.align() }));
}

/**
 * <sb-bubble-content>, or <button sbBubbleContent> / <a sbBubbleContent> for interactive content.
 * A <button> host gets type="button" unless one is given, so it doesn't submit a surrounding form.
 */
@Component({
  selector: "sb-bubble-content, button[sbBubbleContent], a[sbBubbleContent]",
  host: { class: "bubble-content", "data-slot": "bubble-content", "[attr.type]": "buttonType()" },
  template: "<ng-content />",
})
export class SbBubbleContent {
  readonly type = input<"button" | "submit" | "reset">();
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  protected readonly buttonType = computed(() => this.type() ?? (this.host.tagName === "BUTTON" ? "button" : null));
}

/** <sb-bubble-reactions side="top" align="start"> */
@Component({
  selector: "sb-bubble-reactions",
  host: {
    class: "bubble-reactions",
    "data-slot": "bubble-reactions",
    "[attr.data-side]": "side()",
    "[attr.data-align]": "align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
  },
  template: "<ng-content />",
})
export class SbBubbleReactions {
  readonly side = input<BubbleReactionsSide>("bottom");
  readonly align = input<BubbleReactionsAlign>("end");
}

export const SbBubbleImports = [SbBubbleGroup, SbBubble, SbBubbleContent, SbBubbleReactions] as const;
