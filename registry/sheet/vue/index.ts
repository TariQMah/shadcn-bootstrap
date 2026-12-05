import type { InjectionKey, Ref } from "vue";

export type SheetSide = "top" | "right" | "bottom" | "left";

// right/left map to Bootstrap's logical end/start, so they swap sides under dir="rtl".
export const sheetSides = { top: "drawer-top", right: "drawer-end", bottom: "drawer-bottom", left: "drawer-start" } as const;

// Sheet provides the id that links trigger, content, title and description.
export const sheetKey: InjectionKey<{ id: Readonly<Ref<string>> }> = Symbol("sheet");

export { default as Sheet } from "./Sheet.vue";
export { default as SheetClose } from "./SheetClose.vue";
export { default as SheetContent } from "./SheetContent.vue";
export { default as SheetDescription } from "./SheetDescription.vue";
export { default as SheetFooter } from "./SheetFooter.vue";
export { default as SheetHeader } from "./SheetHeader.vue";
export { default as SheetTitle } from "./SheetTitle.vue";
export { default as SheetTrigger } from "./SheetTrigger.vue";
