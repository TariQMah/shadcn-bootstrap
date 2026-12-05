import { Component, input } from "@angular/core";

/**
 * Presentational conversation scroll frame. Anchoring, streaming follow, and history
 * restore are out of scope. A focusable region named "Messages" by default; pass
 * aria-label to rename it.
 */
@Component({
  selector: "sb-message-scroller",
  host: {
    class: "message-scroller scroll-area",
    "data-slot": "message-scroller",
    role: "region",
    "[attr.aria-label]": "ariaLabel()",
    "[attr.tabindex]": "tabIndex()",
  },
  template: "<ng-content />",
})
export class SbMessageScroller {
  readonly tabIndex = input(0, { alias: "tabindex" });
  readonly ariaLabel = input("Messages", { alias: "aria-label" });
}

@Component({
  selector: "sb-message-scroller-content",
  host: {
    class: "message-scroller-content",
    "data-slot": "message-scroller-content",
    role: "log",
    "aria-relevant": "additions",
  },
  template: "<ng-content />",
})
export class SbMessageScrollerContent {}

export const SbMessageScrollerImports = [SbMessageScroller, SbMessageScrollerContent] as const;
