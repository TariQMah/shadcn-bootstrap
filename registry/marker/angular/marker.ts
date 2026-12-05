import { Component, ElementRef, computed, inject, input } from "@angular/core";

const variants = {
  default: "",
  border: "marker-border",
  separator: "marker-separator",
} as const;

export type MarkerVariant = keyof typeof variants;

export function markerVariants({ variant = "default" }: { variant?: MarkerVariant } = {}) {
  return ["marker", variants[variant]].filter(Boolean).join(" ");
}

/**
 * <sb-marker variant="separator">, or <a sbMarker> / <button sbMarker> for interactive markers.
 * A <button> host gets type="button" unless one is given, so it doesn't submit a surrounding form.
 */
@Component({
  selector: "sb-marker, a[sbMarker], button[sbMarker]",
  host: {
    "data-slot": "marker",
    "[attr.type]": "buttonType()",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbMarker {
  readonly variant = input<MarkerVariant>("default");
  readonly type = input<"button" | "submit" | "reset">();
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  protected readonly buttonType = computed(() => this.type() ?? (this.host.tagName === "BUTTON" ? "button" : null));
  protected readonly classes = computed(() => markerVariants({ variant: this.variant() }));
}

@Component({
  selector: "sb-marker-icon",
  host: { class: "marker-icon", "data-slot": "marker-icon", "aria-hidden": "true" },
  template: "<ng-content />",
})
export class SbMarkerIcon {}

@Component({ selector: "sb-marker-content", host: { class: "marker-content", "data-slot": "marker-content" }, template: "<ng-content />" })
export class SbMarkerContent {}

export const SbMarkerImports = [SbMarker, SbMarkerIcon, SbMarkerContent] as const;
