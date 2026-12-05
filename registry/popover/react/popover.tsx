"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// A native popover: the browser opens it from the trigger's popovertarget, closes it on
// Escape or an outside click, and CSS anchor positioning places it next to the trigger.
// PopoverContent must come straight after PopoverTrigger.

const PopoverContext = React.createContext<string | null>(null);

function usePopoverId(part: string) {
  const id = React.useContext(PopoverContext);
  if (id === null) throw new Error(`<${part}> must be used within <Popover>`);
  return id;
}

function Popover({ id, children }: { id?: string; children?: React.ReactNode }) {
  const autoId = React.useId();
  return <PopoverContext value={id ?? `popover-${autoId.replace(/[^\w-]/g, "")}`}>{children}</PopoverContext>;
}

type PopoverTriggerProps = React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. a <Button>) as the trigger instead of a <button>. */
  asChild?: boolean;
};

function PopoverTrigger({ asChild = false, children, ...props }: PopoverTriggerProps) {
  const id = usePopoverId("PopoverTrigger");
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { ...props, "data-slot": "popover-trigger", popoverTarget: id } as React.Attributes);
  }
  return (
    <button type="button" data-slot="popover-trigger" popoverTarget={id} {...props}>
      {children}
    </button>
  );
}

type PopoverContentProps = Omit<React.ComponentProps<"div">, "popover"> & {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px (default 4). */
  sideOffset?: number;
};

function PopoverContent({ className, side, align, sideOffset, style, ...props }: PopoverContentProps) {
  const id = usePopoverId("PopoverContent");
  return (
    <div
      id={id}
      popover="auto"
      role="dialog"
      data-slot="popover-content"
      data-side={side === "bottom" ? undefined : side}
      data-align={align === "center" ? undefined : align}
      className={cn("popover", className)}
      style={sideOffset === undefined ? style : ({ "--sb-popover-offset": `${sideOffset}px`, ...style } as React.CSSProperties)}
      {...props}
    />
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-header" className={cn("popover-header", className)} {...props} />;
}

function PopoverTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-title" className={cn("popover-title", className)} {...props} />;
}

function PopoverDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="popover-description" className={cn("popover-description", className)} {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription };
