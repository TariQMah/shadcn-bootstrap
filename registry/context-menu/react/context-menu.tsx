"use client";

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

// The menu is dropdown-menu's .menu. ContextMenu renders a hidden 0x0 toggle
// (.context-menu-anchor); on right click, ContextMenuTrigger moves it to the pointer
// and clicks it, so Bootstrap's menu.js opens, positions and drives the menu.

/** Move the anchor to the pointer and open (or reopen) the menu there. */
function openContextMenu(trigger: Element, x: number, y: number) {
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

function ContextMenu({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="context-menu" className={cn("context-menu", className)} {...props}>
      <button
        type="button"
        className="context-menu-anchor"
        data-bs-toggle="menu"
        aria-haspopup="menu"
        aria-expanded={false}
        aria-label="Open context menu"
        tabIndex={-1}
      />
      {children}
    </div>
  );
}

type ContextMenuTriggerProps = React.ComponentProps<"div"> & {
  /** Render the single child element as the right-click area. */
  asChild?: boolean;
  disabled?: boolean;
};

function ContextMenuTrigger({ className, asChild = false, disabled, onContextMenu, children, ...props }: ContextMenuTriggerProps) {
  const handler = (event: React.MouseEvent<HTMLElement>) => {
    onContextMenu?.(event as React.MouseEvent<HTMLDivElement>);
    if (disabled || event.defaultPrevented) return;
    if (openContextMenu(event.currentTarget, event.clientX, event.clientY)) event.preventDefault();
  };
  const attrs = { "data-slot": "context-menu-trigger", "data-disabled": disabled || undefined, ...props, onContextMenu: handler };
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...attrs,
      className: cn("context-menu-trigger", className, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div className={cn("context-menu-trigger", className)} {...attrs}>
      {children}
    </div>
  );
}

function ContextMenuContent(props: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-slot="context-menu-content" {...props} />;
}

function ContextMenuLabel(props: React.ComponentProps<typeof DropdownMenuLabel>) {
  return <DropdownMenuLabel data-slot="context-menu-label" {...props} />;
}

function ContextMenuItem(props: React.ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem data-slot="context-menu-item" {...props} />;
}

function ContextMenuCheckboxItem(props: React.ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return <DropdownMenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
}

function ContextMenuRadioItem(props: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return <DropdownMenuRadioItem data-slot="context-menu-radio-item" {...props} />;
}

function ContextMenuShortcut(props: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return <DropdownMenuShortcut data-slot="context-menu-shortcut" {...props} />;
}

function ContextMenuSeparator(props: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return <DropdownMenuSeparator data-slot="context-menu-separator" {...props} />;
}

function ContextMenuSub(props: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger(props: React.ComponentProps<typeof DropdownMenuSubTrigger>) {
  return <DropdownMenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />;
}

function ContextMenuSubContent(props: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return <DropdownMenuSubContent data-slot="context-menu-sub-content" {...props} />;
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  DropdownMenuGroup as ContextMenuGroup,
  DropdownMenuPortal as ContextMenuPortal,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  DropdownMenuRadioGroup as ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuShortcut,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
};
