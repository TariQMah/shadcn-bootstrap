"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Direction = "horizontal" | "vertical";

/** The nearest group's direction, so a handle can default its aria-orientation. */
const ResizableDirectionContext = React.createContext<Direction | null>(null);

/**
 * Resizable panel group. Layout and styling only: set `--bs-resizable-panel-size` on
 * each panel (or a style attribute). Drag behavior is a later small ESM helper; this
 * port does not use react-resizable-panels. shadcn's `orientation` prop is `direction` here.
 */
function ResizablePanelGroup({
  className,
  direction = "horizontal",
  ...props
}: React.ComponentProps<"div"> & { direction?: Direction }) {
  return (
    <ResizableDirectionContext.Provider value={direction}>
      <div
        data-slot="resizable-panel-group"
        data-direction={direction}
        className={cn("resizable-panel-group", className)}
        {...props}
      />
    </ResizableDirectionContext.Provider>
  );
}

function ResizablePanel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="resizable-panel" className={cn("resizable-panel", className)} {...props} />;
}

/**
 * Window splitter. `orientation` is the separator's aria-orientation; it defaults from the
 * group (vertical bar for a horizontal group, horizontal bar for a vertical group).
 * `withHandle` shows the grip. Not focusable yet: a focusable separator needs aria-value*
 * and arrow-key resizing, which arrive with the drag helper.
 */
function ResizableHandle({
  className,
  withHandle = false,
  orientation,
  ...props
}: React.ComponentProps<"div"> & {
  withHandle?: boolean;
  orientation?: Direction;
}) {
  const direction = React.useContext(ResizableDirectionContext);
  return (
    <div
      data-slot="resizable-handle"
      role="separator"
      aria-orientation={orientation ?? (direction === "vertical" ? "horizontal" : "vertical")}
      className={cn("resizable-handle", className)}
      {...props}
    >
      {withHandle ? (
        <div className="resizable-handle-grip" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="12" r="1" />
            <circle cx="9" cy="5" r="1" />
            <circle cx="9" cy="19" r="1" />
            <circle cx="15" cy="12" r="1" />
            <circle cx="15" cy="5" r="1" />
            <circle cx="15" cy="19" r="1" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
