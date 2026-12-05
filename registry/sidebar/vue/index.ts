import { inject, type InjectionKey, type Ref } from "vue";
import { cn } from "@/lib/utils";

export type SidebarContext = {
  /** id of the Sidebar's <dialog>, the drawer the mobile trigger opens. */
  id: string;
  state: Readonly<Ref<"expanded" | "collapsed">>;
  open: Ref<boolean | undefined>;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};

export const sidebarKey: InjectionKey<SidebarContext> = Symbol("sidebar");

export function useSidebar() {
  const context = inject(sidebarKey, null);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

export function sidebarMenuButtonVariants({
  variant = "default",
  size = "default",
  class: className,
}: { variant?: "default" | "outline"; size?: "default" | "sm" | "lg"; class?: string } = {}) {
  return cn(
    "sidebar-menu-button",
    variant === "outline" && "sidebar-menu-button-outline",
    size === "sm" && "sidebar-menu-button-sm",
    size === "lg" && "sidebar-menu-button-lg",
    className,
  );
}

export { default as Sidebar } from "./Sidebar.vue";
export { default as SidebarContent } from "./SidebarContent.vue";
export { default as SidebarFooter } from "./SidebarFooter.vue";
export { default as SidebarGroup } from "./SidebarGroup.vue";
export { default as SidebarGroupAction } from "./SidebarGroupAction.vue";
export { default as SidebarGroupContent } from "./SidebarGroupContent.vue";
export { default as SidebarGroupLabel } from "./SidebarGroupLabel.vue";
export { default as SidebarHeader } from "./SidebarHeader.vue";
export { default as SidebarInput } from "./SidebarInput.vue";
export { default as SidebarInset } from "./SidebarInset.vue";
export { default as SidebarMenu } from "./SidebarMenu.vue";
export { default as SidebarMenuAction } from "./SidebarMenuAction.vue";
export { default as SidebarMenuBadge } from "./SidebarMenuBadge.vue";
export { default as SidebarMenuButton } from "./SidebarMenuButton.vue";
export { default as SidebarMenuItem } from "./SidebarMenuItem.vue";
export { default as SidebarMenuSkeleton } from "./SidebarMenuSkeleton.vue";
export { default as SidebarMenuSub } from "./SidebarMenuSub.vue";
export { default as SidebarMenuSubButton } from "./SidebarMenuSubButton.vue";
export { default as SidebarMenuSubItem } from "./SidebarMenuSubItem.vue";
export { default as SidebarProvider } from "./SidebarProvider.vue";
export { default as SidebarRail } from "./SidebarRail.vue";
export { default as SidebarSeparator } from "./SidebarSeparator.vue";
export { default as SidebarTrigger } from "./SidebarTrigger.vue";
