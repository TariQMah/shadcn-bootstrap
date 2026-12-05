"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "",
  outline: "item-outline",
  muted: "item-muted",
} as const;

const sizes = {
  default: "",
  sm: "item-sm",
} as const;

const mediaVariants = {
  default: "",
  icon: "item-media-icon",
  image: "item-media-image",
} as const;

export type ItemVariant = keyof typeof variants;
export type ItemSize = keyof typeof sizes;
export type ItemMediaVariant = keyof typeof mediaVariants;

export function itemVariants({
  variant = "default",
  size = "default",
  className,
}: { variant?: ItemVariant; size?: ItemSize; className?: string } = {}) {
  return cn("item", variants[variant], sizes[size], className);
}

/** Tells Items they sit in an ItemGroup (role="list"), so they render role="listitem". */
const ItemGroupContext = React.createContext(false);

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ItemGroupContext.Provider value={true}>
      <div role="list" data-slot="item-group" className={cn("item-group", className)} {...props} />
    </ItemGroupContext.Provider>
  );
}

/** Decorative: hidden from assistive tech, so it is valid between the listitems of an ItemGroup. */
function ItemSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="item-separator" aria-hidden="true" className={cn("item-separator", className)} {...props} />;
}

type ItemProps = React.ComponentProps<"div"> & {
  variant?: ItemVariant;
  size?: ItemSize;
  /**
   * Render the single child element (e.g. an <a>) with the item's classes instead of a <div>.
   * The child keeps its own role, so a link item in an ItemGroup gets no role="listitem".
   */
  asChild?: boolean;
};

function Item({ className, variant = "default", size = "default", asChild = false, children, ...props }: ItemProps) {
  const inGroup = React.useContext(ItemGroupContext);
  const classes = itemVariants({ variant, size, className });
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "item",
      "data-variant": variant,
      "data-size": size,
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <div
      role={inGroup ? "listitem" : undefined}
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={classes}
      {...props}
    >
      {children}
    </div>
  );
}

function ItemMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: ItemMediaVariant }) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn("item-media", mediaVariants[variant], className)}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("item-content", className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("item-title", className)} {...props} />;
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("item-description", className)} {...props} />;
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("item-actions", className)} {...props} />;
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-header" className={cn("item-header", className)} {...props} />;
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-footer" className={cn("item-footer", className)} {...props} />;
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
};
