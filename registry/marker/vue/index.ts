import { cn } from "@/lib/utils";

export { default as Marker } from "./Marker.vue";
export { default as MarkerIcon } from "./MarkerIcon.vue";
export { default as MarkerContent } from "./MarkerContent.vue";

const variants = {
  default: "",
  border: "marker-border",
  separator: "marker-separator",
} as const;

export type MarkerVariant = keyof typeof variants;

export function markerVariants({
  variant = "default",
  class: className,
}: { variant?: MarkerVariant; class?: string } = {}) {
  return cn("marker", variants[variant], className);
}
