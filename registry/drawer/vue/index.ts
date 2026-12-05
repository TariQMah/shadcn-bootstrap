import type { InjectionKey, Ref } from "vue";

export type DrawerDirection = "top" | "bottom" | "left" | "right";

// left/right map to Bootstrap's logical start/end, so they swap sides under dir="rtl".
export const drawerPlacements = { top: "drawer-top", bottom: "drawer-bottom", left: "drawer-start", right: "drawer-end" } as const;

// Drawer provides the id that links trigger, content, title and description, and the direction.
export const drawerKey: InjectionKey<{ id: Readonly<Ref<string>>; direction: Readonly<Ref<DrawerDirection>> }> = Symbol("drawer");

export { default as Drawer } from "./Drawer.vue";
export { default as DrawerClose } from "./DrawerClose.vue";
export { default as DrawerContent } from "./DrawerContent.vue";
export { default as DrawerDescription } from "./DrawerDescription.vue";
export { default as DrawerFooter } from "./DrawerFooter.vue";
export { default as DrawerHeader } from "./DrawerHeader.vue";
export { default as DrawerTitle } from "./DrawerTitle.vue";
export { default as DrawerTrigger } from "./DrawerTrigger.vue";
