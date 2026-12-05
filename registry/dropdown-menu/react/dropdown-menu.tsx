"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Bootstrap 6's menu.js does the behavior (open/close, positioning, arrow keys,
// Escape, sub-menus) from the data-bs-toggle="menu" attribute. Load Bootstrap's JS
// on the client. Placement and offset are Bootstrap options on the trigger:
// <DropdownMenuTrigger data-bs-placement="bottom-end" data-bs-offset="0,4">.
//
// Items must be direct children of DropdownMenuContent (or DropdownMenuSubContent):
// Bootstrap's keyboard navigation only looks there, so DropdownMenuGroup and
// DropdownMenuRadioGroup render no element.

/** Render the single child element with these props instead of the default element. */
function asChildElement(children: React.ReactNode, props: Record<string, unknown>, className: string) {
  if (!React.isValidElement<{ className?: string }>(children)) return null;
  return React.cloneElement(children, {
    ...props,
    className: cn(className, children.props.className),
  } as React.Attributes & { className: string });
}

function DropdownMenu({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dropdown-menu" className={cn("dropdown-menu", className)} {...props} />;
}

/** No portal: the menu stays next to its trigger. Use data-bs-container="body" on the trigger to move it. */
function DropdownMenuPortal({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}

type DropdownMenuTriggerProps = React.ComponentProps<"button"> & {
  /** Render the single child (e.g. a <Button>) as the trigger. */
  asChild?: boolean;
};

function DropdownMenuTrigger({ className, asChild = false, children, ...props }: DropdownMenuTriggerProps) {
  const attrs = {
    "data-slot": "dropdown-menu-trigger",
    "data-bs-toggle": "menu",
    "aria-haspopup": "menu" as const,
    "aria-expanded": false,
    ...props,
  };
  if (asChild) {
    const child = asChildElement(children, attrs, className ?? "");
    if (child) return child;
  }
  return (
    <button type="button" className={className} {...attrs}>
      {children}
    </button>
  );
}

function DropdownMenuContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dropdown-menu-content" role="menu" className={cn("menu", className)} {...props} />;
}

/** Groups items for readability; renders no element (see the note at the top). */
function DropdownMenuGroup({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}

function DropdownMenuLabel({ className, inset, ...props }: React.ComponentProps<"div"> & { inset?: boolean }) {
  return (
    <div
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      className={cn("menu-header", inset && "menu-item-inset", className)}
      {...props}
    />
  );
}

type DropdownMenuItemProps = React.ComponentProps<"button"> & {
  inset?: boolean;
  variant?: "default" | "destructive";
  /** Render the single child (e.g. an <a>) as the item. */
  asChild?: boolean;
};

function DropdownMenuItem({ className, inset, variant = "default", asChild = false, disabled, children, ...props }: DropdownMenuItemProps) {
  const classes = cn("menu-item", inset && "menu-item-inset", variant === "destructive" && "theme-danger", className);
  const attrs = { "data-slot": "dropdown-menu-item", "data-inset": inset || undefined, "data-variant": variant, role: "menuitem", ...props };
  if (asChild) {
    // A link can't be :disabled: .disabled + aria-disabled style it and make
    // Bootstrap's keyboard navigation skip it. Other elements get `disabled`.
    const isLink = React.isValidElement(children) && children.type === "a";
    const child = isLink
      ? asChildElement(children, { ...attrs, "aria-disabled": disabled || undefined }, cn(classes, disabled && "disabled"))
      : asChildElement(children, { ...attrs, disabled }, classes);
    if (child) return child;
  }
  return (
    <button type="button" className={classes} disabled={disabled} {...attrs}>
      {children}
    </button>
  );
}

const indicatorSvg = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type DropdownMenuCheckboxItemProps = Omit<React.ComponentProps<"button">, "defaultChecked"> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

function DropdownMenuCheckboxItem({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  children,
  ...props
}: DropdownMenuCheckboxItemProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
  const isChecked = checked ?? uncontrolled;
  return (
    <button
      type="button"
      data-slot="dropdown-menu-checkbox-item"
      role="menuitemcheckbox"
      aria-checked={isChecked}
      className={cn("menu-item", className)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (checked === undefined) setUncontrolled(!isChecked);
        onCheckedChange?.(!isChecked);
      }}
      {...props}
    >
      <span className="menu-item-indicator">
        <svg {...indicatorSvg}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      {children}
    </button>
  );
}

type RadioGroupContextValue = { value?: string; select: (value: string) => void };
const DropdownMenuRadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

type DropdownMenuRadioGroupProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
};

/** Holds the selected value for its DropdownMenuRadioItems; renders no element. */
function DropdownMenuRadioGroup({ value, defaultValue, onValueChange, children }: DropdownMenuRadioGroupProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const ctx: RadioGroupContextValue = {
    value: value ?? uncontrolled,
    select: (next) => {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
  };
  return <DropdownMenuRadioGroupContext value={ctx}>{children}</DropdownMenuRadioGroupContext>;
}

type DropdownMenuRadioItemProps = Omit<React.ComponentProps<"button">, "value"> & { value: string };

function DropdownMenuRadioItem({ className, value, onClick, children, ...props }: DropdownMenuRadioItemProps) {
  const group = React.useContext(DropdownMenuRadioGroupContext);
  return (
    <button
      type="button"
      data-slot="dropdown-menu-radio-item"
      role="menuitemradio"
      value={value}
      aria-checked={group?.value === value}
      className={cn("menu-item", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) group?.select(value);
      }}
      {...props}
    >
      <span className="menu-item-indicator">
        <svg {...indicatorSvg}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      </span>
      {children}
    </button>
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="dropdown-menu-shortcut" className={cn("menu-shortcut", className)} {...props} />;
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="dropdown-menu-separator" className={cn("menu-divider", className)} {...props} />;
}

function DropdownMenuSub({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dropdown-menu-sub" className={cn("submenu", className)} {...props} />;
}

/** Bootstrap adds aria-haspopup / aria-expanded and draws the chevron. */
function DropdownMenuSubTrigger({ className, inset, ...props }: React.ComponentProps<"button"> & { inset?: boolean }) {
  return (
    <button
      type="button"
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset || undefined}
      role="menuitem"
      className={cn("menu-item", inset && "menu-item-inset", className)}
      {...props}
    />
  );
}

function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dropdown-menu-sub-content" role="menu" className={cn("menu", className)} {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
