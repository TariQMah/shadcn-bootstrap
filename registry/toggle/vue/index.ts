import { cn } from "@/lib/utils";

export { default as Toggle } from "./Toggle.vue";

const variants = { default: "", outline: "toggle-outline" } as const;
const sizes = { default: "", sm: "btn-sm", lg: "btn-lg" } as const;

export type ToggleVariant = keyof typeof variants;
export type ToggleSize = keyof typeof sizes;

export function toggleVariants({
  variant = "default",
  size = "default",
  class: className,
}: { variant?: ToggleVariant; size?: ToggleSize; class?: string } = {}) {
  return cn("btn toggle", variants[variant], sizes[size], className);
}
