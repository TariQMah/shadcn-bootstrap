import * as React from "react";
import { cn } from "@/lib/utils";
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

// Each MenubarMenu is a Bootstrap menu (data-bs-toggle="menu"): click a trigger to
// open it; arrow keys, Escape and sub-menus come from Bootstrap's menu.js. The
// menus and items are dropdown-menu's.
//
// The bar is a row of menu buttons, not an ARIA menubar: Tab moves between the
// triggers, and arrow keys work inside an open menu. No role="menubar", which
// would promise arrow-key focus between triggers.

function Menubar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="menubar" className={cn("menubar", className)} {...props} />;
}

function MenubarMenu({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="menubar-menu" className={cn("menubar-menu", className)} {...props} />;
}

/** Opens below the trigger, 8px down and 4px towards the start (shadcn's sideOffset / alignOffset). */
function MenubarTrigger({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="menubar-trigger"
      data-bs-toggle="menu"
      data-bs-offset="-4,8"
      aria-haspopup="menu"
      aria-expanded={false}
      className={cn("menubar-trigger", className)}
      {...props}
    />
  );
}

function MenubarContent(props: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-slot="menubar-content" {...props} />;
}

function MenubarLabel(props: React.ComponentProps<typeof DropdownMenuLabel>) {
  return <DropdownMenuLabel data-slot="menubar-label" {...props} />;
}

function MenubarItem(props: React.ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem data-slot="menubar-item" {...props} />;
}

function MenubarCheckboxItem(props: React.ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return <DropdownMenuCheckboxItem data-slot="menubar-checkbox-item" {...props} />;
}

function MenubarRadioItem(props: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem data-slot="menubar-radio-item" {...props} />;
}

function MenubarShortcut(props: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return <DropdownMenuShortcut data-slot="menubar-shortcut" {...props} />;
}

function MenubarSeparator(props: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator data-slot="menubar-separator" {...props} />;
}

function MenubarSub(props: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub data-slot="menubar-sub" {...props} />;
}

function MenubarSubTrigger(props: React.ComponentProps<typeof DropdownMenuSubTrigger>) {
  return <DropdownMenuSubTrigger data-slot="menubar-sub-trigger" {...props} />;
}

function MenubarSubContent(props: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return <DropdownMenuSubContent data-slot="menubar-sub-content" {...props} />;
}

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  DropdownMenuGroup as MenubarGroup,
  DropdownMenuPortal as MenubarPortal,
  MenubarLabel,
  MenubarItem,
  MenubarCheckboxItem,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  MenubarRadioItem,
  MenubarShortcut,
  MenubarSeparator,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
};
