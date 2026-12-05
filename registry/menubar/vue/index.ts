import { defineComponent, h, type Component } from "vue";
import {
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

/** A dropdown-menu part rendered with this component's data-slot. */
function withSlot<T extends Component>(component: T, slot: string): T {
  return defineComponent({
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(component as Component, { ...attrs, "data-slot": slot }, slots);
    },
  }) as unknown as T;
}

export { default as Menubar } from "./Menubar.vue";
export { default as MenubarMenu } from "./MenubarMenu.vue";
export { default as MenubarTrigger } from "./MenubarTrigger.vue";
export const MenubarContent = withSlot(DropdownMenuContent, "menubar-content");
export const MenubarGroup = DropdownMenuGroup;
export const MenubarPortal = DropdownMenuPortal;
export const MenubarLabel = withSlot(DropdownMenuLabel, "menubar-label");
export const MenubarItem = withSlot(DropdownMenuItem, "menubar-item");
export const MenubarCheckboxItem = withSlot(DropdownMenuCheckboxItem, "menubar-checkbox-item");
export const MenubarRadioGroup = DropdownMenuRadioGroup;
export const MenubarRadioItem = withSlot(DropdownMenuRadioItem, "menubar-radio-item");
export const MenubarShortcut = withSlot(DropdownMenuShortcut, "menubar-shortcut");
export const MenubarSeparator = withSlot(DropdownMenuSeparator, "menubar-separator");
export const MenubarSub = withSlot(DropdownMenuSub, "menubar-sub");
export const MenubarSubTrigger = withSlot(DropdownMenuSubTrigger, "menubar-sub-trigger");
export const MenubarSubContent = withSlot(DropdownMenuSubContent, "menubar-sub-content");
