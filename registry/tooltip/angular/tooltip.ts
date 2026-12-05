import { DestroyRef, Directive, ElementRef, afterRenderEffect, inject, input } from "@angular/core";
import type { Tooltip as BootstrapTooltip } from "bootstrap";

/**
 * <button sbButton variant="outline" sbTooltip="Add to library" sbTooltipSide="bottom">Hover</button>
 * Bootstrap's JS builds the tooltip from these data-bs-* attributes when the trigger is first
 * hovered or focused. The text is plain text.
 */
@Directive({
  selector: "[sbTooltip]",
  host: {
    "data-slot": "tooltip-trigger",
    "data-bs-toggle": "tooltip",
    "[attr.data-bs-title]": "sbTooltip()",
    "[attr.data-bs-placement]": "sbTooltipSide() === 'top' ? null : sbTooltipSide()",
    "[attr.data-bs-offset]": "sbTooltipSideOffset() === undefined ? null : '0,' + sbTooltipSideOffset()",
    "[attr.data-bs-delay]": "sbTooltipDelay() ?? null",
    "[attr.data-bs-custom-class]": "sbTooltipClass() ?? null",
  },
})
export class SbTooltip {
  readonly sbTooltip = input.required<string>();
  /** Bootstrap placement (default top). */
  readonly sbTooltipSide = input<"top" | "right" | "bottom" | "left">("top");
  /** Gap to the trigger in px (Bootstrap's default is 6, arrow included). */
  readonly sbTooltipSideOffset = input<number>();
  /** ms before the tooltip opens and closes (default 0). */
  readonly sbTooltipDelay = input<number>();
  /** Extra classes for the tooltip element (Bootstrap's customClass). */
  readonly sbTooltipClass = input<string>();

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let tooltip: typeof BootstrapTooltip | undefined;
    // Bootstrap creates the tooltip on the first hover or focus and reads its text then. Push
    // later text into it, and dispose of it with the trigger. Its JS is ESM and reads `document`,
    // so it loads after render, in the browser only.
    afterRenderEffect(async () => {
      const text = this.sbTooltip();
      tooltip ??= (await import("bootstrap")).Tooltip;
      tooltip.getInstance(el)?.setContent({ ".tooltip-inner": text });
    });
    inject(DestroyRef).onDestroy(() => tooltip?.getInstance(el)?.dispose());
  }
}
