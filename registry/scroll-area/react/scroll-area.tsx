import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Native scrolling with a thin, themed scrollbar. The element itself scrolls (vertically by default)
 * and is focusable so keyboard users can scroll it; pass tabIndex={-1} to drop the tab stop.
 * A tab stop needs a name: pass role="region" and an aria-label (e.g. aria-label="Tags").
 */
function ScrollArea({ className, tabIndex = 0, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="scroll-area" tabIndex={tabIndex} className={cn("scroll-area", className)} {...props} />;
}

/**
 * Kept for shadcn's API. Browsers draw the scrollbar, so this renders an empty marker:
 * <ScrollBar orientation="horizontal" /> as a direct child of ScrollArea turns on horizontal scrolling.
 */
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { orientation?: "vertical" | "horizontal" }) {
  return (
    <div
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      aria-hidden="true"
      className={cn("scroll-area-scrollbar", className)}
      {...props}
    />
  );
}

export { ScrollArea, ScrollBar };
