import { cn } from "@/lib/utils";

export { default as Bubble } from "./Bubble.vue";
export { default as BubbleGroup } from "./BubbleGroup.vue";
export { default as BubbleContent } from "./BubbleContent.vue";
export { default as BubbleReactions } from "./BubbleReactions.vue";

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
  class: className,
}: { variant?: BubbleVariant; align?: BubbleAlign; class?: string } = {}) {
  return cn("bubble", variants[variant], aligns[align], className);
}
