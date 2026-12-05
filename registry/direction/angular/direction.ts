import { Component, computed, inject, input, type Signal } from "@angular/core";

export type Direction = "ltr" | "rtl";

/**
 * <sb-direction-provider dir="rtl">: sets the reading direction for its subtree with the HTML dir
 * attribute. The element has display: contents, so it doesn't affect layout.
 */
@Component({
  selector: "sb-direction-provider",
  host: { class: "direction", "data-slot": "direction", "[attr.dir]": "value()" },
  template: "<ng-content />",
})
export class SbDirectionProvider {
  readonly dir = input<Direction>();
  /** Same as dir, matching shadcn's prop name. Wins over dir when both are set. */
  readonly direction = input<Direction>();
  readonly value = computed<Direction>(() => this.direction() ?? this.dir() ?? "ltr");
}

/** The direction set by the nearest sb-direction-provider, or "ltr". Call it in an injection context. */
export function injectDirection(): Signal<Direction> {
  const provider = inject(SbDirectionProvider, { optional: true });
  return provider ? provider.value : computed(() => "ltr" as const);
}
