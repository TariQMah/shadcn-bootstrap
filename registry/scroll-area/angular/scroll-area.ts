import { Component, input } from "@angular/core";

/**
 * Native scrolling with a thin, themed scrollbar. Focusable so keyboard users can scroll it;
 * pass tabindex="-1" to drop the tab stop. A tab stop needs a name: pass role="region" and an aria-label.
 * <sb-scroll-area class="border" style="height: 18rem" role="region" aria-label="Tags">
 */
@Component({
  selector: "sb-scroll-area",
  host: { class: "scroll-area", "data-slot": "scroll-area", tabindex: "0" },
  template: "<ng-content />",
})
export class SbScrollArea {}

/** An empty marker: <sb-scroll-bar orientation="horizontal" /> inside sb-scroll-area turns on horizontal scrolling. */
@Component({
  selector: "sb-scroll-bar",
  host: {
    class: "scroll-area-scrollbar",
    "data-slot": "scroll-area-scrollbar",
    "aria-hidden": "true",
    "[attr.data-orientation]": "orientation()",
  },
  template: "",
})
export class SbScrollBar {
  readonly orientation = input<"vertical" | "horizontal">("vertical");
}

export const SbScrollAreaImports = [SbScrollArea, SbScrollBar] as const;
