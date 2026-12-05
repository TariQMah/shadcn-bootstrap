import type { InjectionKey } from "vue";
import { cn } from "@/lib/utils";

export { default as Item } from "./Item.vue";
export { default as ItemActions } from "./ItemActions.vue";
export { default as ItemContent } from "./ItemContent.vue";
export { default as ItemDescription } from "./ItemDescription.vue";
export { default as ItemFooter } from "./ItemFooter.vue";
export { default as ItemGroup } from "./ItemGroup.vue";
export { default as ItemHeader } from "./ItemHeader.vue";
export { default as ItemMedia } from "./ItemMedia.vue";
export { default as ItemSeparator } from "./ItemSeparator.vue";
export { default as ItemTitle } from "./ItemTitle.vue";

/** Provided by ItemGroup (role="list") so Items render role="listitem". */
export const itemGroupKey: InjectionKey<boolean> = Symbol("item-group");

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

export function itemVariants({
  variant = "default",
  size = "default",
  class: className,
}: { variant?: ItemVariant; size?: ItemSize; class?: string } = {}) {
  return cn("item", variants[variant], sizes[size], className);
}

export function itemMediaVariants({ variant = "default", class: className }: { variant?: ItemMediaVariant; class?: string } = {}) {
  return cn("item-media", mediaVariants[variant], className);
}
