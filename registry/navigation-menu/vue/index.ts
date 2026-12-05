import { cn } from "@/lib/utils";

export { default as NavigationMenu } from "./NavigationMenu.vue";
export { default as NavigationMenuList } from "./NavigationMenuList.vue";
export { default as NavigationMenuItem } from "./NavigationMenuItem.vue";
export { default as NavigationMenuTrigger } from "./NavigationMenuTrigger.vue";
export { default as NavigationMenuContent } from "./NavigationMenuContent.vue";
export { default as NavigationMenuLink } from "./NavigationMenuLink.vue";

/** The trigger's look, for a top-level NavigationMenuLink: <NavigationMenuLink :class="navigationMenuTriggerStyle()">. */
export function navigationMenuTriggerStyle({ class: className }: { class?: string } = {}) {
  return cn("navigation-menu-trigger", className);
}
