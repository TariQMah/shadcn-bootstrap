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

/** Move the context menu's anchor to the pointer and open (or reopen) the menu there. */
export function openContextMenu(trigger: Element, x: number, y: number) {
  const anchor = trigger.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .context-menu-anchor");
  if (!anchor) return false;
  anchor.style.left = "0px";
  anchor.style.top = "0px";
  const origin = anchor.getBoundingClientRect(); // corrects for transformed ancestors
  anchor.style.left = `${x - origin.left}px`;
  anchor.style.top = `${y - origin.top}px`;
  if (anchor.getAttribute("aria-expanded") === "true") anchor.click(); // close, then reopen at the new point
  anchor.click();
  return true;
}

/** A dropdown-menu part rendered with this component's data-slot. */
function withSlot<T extends Component>(component: T, slot: string): T {
  return defineComponent({
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(component as Component, { ...attrs, "data-slot": slot }, slots);
    },
  }) as unknown as T;
}

export { default as ContextMenu } from "./ContextMenu.vue";
export { default as ContextMenuTrigger } from "./ContextMenuTrigger.vue";
export const ContextMenuContent = withSlot(DropdownMenuContent, "context-menu-content");
export const ContextMenuGroup = DropdownMenuGroup;
export const ContextMenuPortal = DropdownMenuPortal;
export const ContextMenuLabel = withSlot(DropdownMenuLabel, "context-menu-label");
export const ContextMenuItem = withSlot(DropdownMenuItem, "context-menu-item");
export const ContextMenuCheckboxItem = withSlot(DropdownMenuCheckboxItem, "context-menu-checkbox-item");
export const ContextMenuRadioGroup = DropdownMenuRadioGroup;
export const ContextMenuRadioItem = withSlot(DropdownMenuRadioItem, "context-menu-radio-item");
export const ContextMenuShortcut = withSlot(DropdownMenuShortcut, "context-menu-shortcut");
export const ContextMenuSeparator = withSlot(DropdownMenuSeparator, "context-menu-separator");
export const ContextMenuSub = withSlot(DropdownMenuSub, "context-menu-sub");
export const ContextMenuSubTrigger = withSlot(DropdownMenuSubTrigger, "context-menu-sub-trigger");
export const ContextMenuSubContent = withSlot(DropdownMenuSubContent, "context-menu-sub-content");
