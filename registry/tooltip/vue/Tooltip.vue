<script setup lang="ts">
import { Comment, Fragment, Text, cloneVNode, isVNode, useSlots, type VNode } from "vue";
import TooltipContent from "./TooltipContent.vue";
import TooltipTrigger from "./TooltipTrigger.vue";

// Bootstrap's JS builds the tooltip from the trigger's data-bs-* attributes when it is first
// hovered or focused. <Tooltip> reads <TooltipContent>'s text and side and puts them on
// <TooltipTrigger>, so both must be direct children of <Tooltip>. The content is plain text.
const props = defineProps<{
  /** ms before the tooltip opens and closes (default 0). */
  delayDuration?: number;
}>();
const slots = useSlots();

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap((node) => (node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node]));
}

function textOf(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (!isVNode(node) || node.type === Comment) return "";
  if (node.type === Text) return String(node.children);
  const children = node.children as unknown;
  if (children && typeof children === "object" && !Array.isArray(children) && "default" in children) {
    return textOf((children as { default: () => VNode[] }).default());
  }
  return textOf(children);
}

const Render = () => {
  const nodes = flatten(slots.default?.() ?? []);
  const content = nodes.find((node) => node.type === TooltipContent);
  const tip = content?.props ?? {};
  const side = tip.side as string | undefined;
  const offset = (tip.sideOffset ?? tip["side-offset"]) as number | string | undefined;
  return nodes
    .filter((node) => node !== content)
    .map((node) =>
      content && node.type === TooltipTrigger
        ? cloneVNode(node, {
            "data-bs-title": textOf(content),
            "data-bs-placement": side === "top" ? undefined : side,
            "data-bs-offset": offset === undefined ? undefined : `0,${offset}`,
            "data-bs-delay": props.delayDuration,
            "data-bs-custom-class": tip.class,
          })
        : node,
    );
};
</script>

<template>
  <Render />
</template>
