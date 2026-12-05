import { Component, Directive, ElementRef, computed, inject, input } from "@angular/core";

const variants = {
  default: "",
  outline: "item-outline",
  muted: "item-muted",
} as const;

const sizes = {
  default: "",
  sm: "item-sm",
} as const;

const mediaVariants = {
  default: "",
  icon: "item-media-icon",
  image: "item-media-image",
} as const;

export type ItemVariant = keyof typeof variants;
export type ItemSize = keyof typeof sizes;
export type ItemMediaVariant = keyof typeof mediaVariants;

export function itemVariants({ variant = "default", size = "default" }: { variant?: ItemVariant; size?: ItemSize } = {}) {
  return ["item", variants[variant], sizes[size]].filter(Boolean).join(" ");
}

@Component({ selector: "sb-item-group", host: { class: "item-group", role: "list", "data-slot": "item-group" }, template: "<ng-content />" })
export class SbItemGroup {}

/** <hr sbItemSeparator>; decorative, hidden from assistive tech so it is valid inside a role="list" group. */
@Directive({
  selector: "hr[sbItemSeparator]",
  host: { class: "item-separator", "data-slot": "item-separator", "aria-hidden": "true" },
})
export class SbItemSeparator {}

/**
 * <sb-item variant="outline" size="sm">, or <a sbItem href="…"> for a link item.
 * Inside <sb-item-group> (role="list") <sb-item> gets role="listitem"; a link item keeps its link role.
 */
@Component({
  selector: "sb-item, a[sbItem]",
  host: {
    "[attr.role]": "role",
    "data-slot": "item",
    "[attr.data-variant]": "variant()",
    "[attr.data-size]": "size()",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbItem {
  readonly variant = input<ItemVariant>("default");
  readonly size = input<ItemSize>("default");
  protected readonly classes = computed(() => itemVariants({ variant: this.variant(), size: this.size() }));
  protected readonly role =
    inject(SbItemGroup, { optional: true }) && inject(ElementRef<HTMLElement>).nativeElement.localName !== "a"
      ? "listitem"
      : null;
}

/** <sb-item-media variant="icon"> */
@Component({
  selector: "sb-item-media",
  host: { "data-slot": "item-media", "[attr.data-variant]": "variant()", "[class]": "classes()" },
  template: "<ng-content />",
})
export class SbItemMedia {
  readonly variant = input<ItemMediaVariant>("default");
  protected readonly classes = computed(() => ["item-media", mediaVariants[this.variant()]].filter(Boolean).join(" "));
}

@Component({ selector: "sb-item-content", host: { class: "item-content", "data-slot": "item-content" }, template: "<ng-content />" })
export class SbItemContent {}

@Component({ selector: "sb-item-title", host: { class: "item-title", "data-slot": "item-title" }, template: "<ng-content />" })
export class SbItemTitle {}

/** <p sbItemDescription> */
@Directive({ selector: "p[sbItemDescription]", host: { class: "item-description", "data-slot": "item-description" } })
export class SbItemDescription {}

@Component({ selector: "sb-item-actions", host: { class: "item-actions", "data-slot": "item-actions" }, template: "<ng-content />" })
export class SbItemActions {}

@Component({ selector: "sb-item-header", host: { class: "item-header", "data-slot": "item-header" }, template: "<ng-content />" })
export class SbItemHeader {}

@Component({ selector: "sb-item-footer", host: { class: "item-footer", "data-slot": "item-footer" }, template: "<ng-content />" })
export class SbItemFooter {}

export const SbItemImports = [
  SbItemGroup, SbItemSeparator, SbItem, SbItemMedia, SbItemContent, SbItemTitle,
  SbItemDescription, SbItemActions, SbItemHeader, SbItemFooter,
] as const;
