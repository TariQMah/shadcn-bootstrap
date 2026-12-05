import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Presentational conversation scroll frame. Composes the scroll-area look for a
 * thin themed scrollbar.
 *
 * Out of scope: turn anchoring, streamed auto-follow, history restore, jump-to-message,
 * visibility tracking, and MessageScrollerProvider / Viewport / Item / Button behavior
 * from shadcn's headless MessageScroller. Wire those in product code if you need them.
 *
 * A focusable region named "Messages" by default; pass aria-label to rename it.
 */
function MessageScroller({ className, tabIndex = 0, "aria-label": ariaLabel = "Messages", ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller"
      role="region"
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      className={cn("message-scroller scroll-area", className)}
      {...props}
    />
  );
}

/**
 * Transcript container inside MessageScroller. Defaults to a polite live region so
 * newly appended rows can be announced; set aria-busy while a turn streams if you
 * want announcements to wait for the completed row.
 */
function MessageScrollerContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller-content"
      role="log"
      aria-relevant="additions"
      className={cn("message-scroller-content", className)}
      {...props}
    />
  );
}

export { MessageScroller, MessageScrollerContent };
