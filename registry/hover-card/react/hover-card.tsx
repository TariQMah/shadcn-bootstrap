import * as React from "react";
import { cn } from "@/lib/utils";

// CSS only: the content shows while the pointer is over the card or focus is inside it.

type HoverCardProps = React.ComponentProps<"div"> & {
  /** ms before the card opens (default 700). */
  openDelay?: number;
  /** ms before the card closes (default 300). */
  closeDelay?: number;
};

function HoverCard({ className, openDelay, closeDelay, style, ...props }: HoverCardProps) {
  const delays: Record<string, string> = {};
  if (openDelay !== undefined) delays["--sb-hover-card-open-delay"] = `${openDelay}ms`;
  if (closeDelay !== undefined) delays["--sb-hover-card-close-delay"] = `${closeDelay}ms`;
  return <div data-slot="hover-card" className={cn("hover-card", className)} style={{ ...delays, ...style }} {...props} />;
}

type HoverCardTriggerProps = React.ComponentProps<"a"> & {
  /** Render the single child element (e.g. a <Button>) as the trigger instead of an <a>. */
  asChild?: boolean;
};

function HoverCardTrigger({ className, asChild = false, children, ...props }: HoverCardTriggerProps) {
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "hover-card-trigger",
      className: cn("hover-card-trigger", children.props.className, className),
    } as React.Attributes & { className: string });
  }
  return (
    <a data-slot="hover-card-trigger" className={cn("hover-card-trigger", className)} {...props}>
      {children}
    </a>
  );
}

type HoverCardContentProps = React.ComponentProps<"div"> & {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px (default 4). */
  sideOffset?: number;
};

function HoverCardContent({ className, side, align, sideOffset, style, ...props }: HoverCardContentProps) {
  return (
    <div
      data-slot="hover-card-content"
      data-side={side === "bottom" ? undefined : side}
      data-align={align === "center" ? undefined : align}
      className={cn("popover hover-card-content", className)}
      style={sideOffset === undefined ? style : ({ "--sb-hover-card-offset": `${sideOffset}px`, ...style } as React.CSSProperties)}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
