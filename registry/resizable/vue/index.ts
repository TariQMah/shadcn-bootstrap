import type { ComputedRef, InjectionKey } from "vue";

export { default as ResizablePanelGroup } from "./ResizablePanelGroup.vue";
export { default as ResizablePanel } from "./ResizablePanel.vue";
export { default as ResizableHandle } from "./ResizableHandle.vue";

/** Provided by ResizablePanelGroup so a handle can default its aria-orientation. */
export const resizableDirectionKey: InjectionKey<ComputedRef<"horizontal" | "vertical">> = Symbol("resizable-direction");
