"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type CollapsibleContextValue = { contentId: string; open: boolean; disabled?: boolean };

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

function useCollapsible() {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) throw new Error("Collapsible parts must be used within <Collapsible>.");
  return ctx;
}

type CollapsibleProps = React.ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
};

/**
 * Bootstrap's Collapse plugin opens and closes the content (data-bs-toggle="collapse" on the trigger).
 * This component only mirrors its show/hide events into `open` / `onOpenChange`.
 */
function Collapsible({ className, open, defaultOpen = false, onOpenChange, disabled, ref, ...props }: CollapsibleProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const isOpen = open ?? uncontrolled;
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const contentId = `collapsible-${React.useId().replace(/[^\w-]/g, "")}`;
  const root = React.useRef<HTMLDivElement>(null);
  const onOpenChangeRef = React.useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const listener = (event: Event) => {
      // Nested collapsibles bubble their events through this one; only follow our own content.
      if ((event.target as HTMLElement).id !== contentId) return;
      const next = event.type.startsWith("show");
      setUncontrolled(next);
      onOpenChangeRef.current?.(next);
    };
    el.addEventListener("show.bs.collapse", listener);
    el.addEventListener("hide.bs.collapse", listener);
    return () => {
      el.removeEventListener("show.bs.collapse", listener);
      el.removeEventListener("hide.bs.collapse", listener);
    };
  }, [contentId]);

  return (
    <CollapsibleContext value={{ contentId, open: isOpen, disabled }}>
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        data-slot="collapsible"
        data-state={isOpen ? "open" : "closed"}
        className={cn("collapsible", className)}
        {...props}
      />
    </CollapsibleContext>
  );
}

type CollapsibleTriggerProps = React.ComponentProps<"button"> & {
  /** Put the trigger behavior on the single child element (e.g. a <Button>) instead of a <button>. */
  asChild?: boolean;
};

function CollapsibleTrigger({ asChild = false, children, ...props }: CollapsibleTriggerProps) {
  const { contentId, open, disabled } = useCollapsible();
  const trigger = {
    "data-slot": "collapsible-trigger",
    "data-state": open ? "open" : "closed",
    "data-bs-toggle": "collapse",
    "data-bs-target": `#${contentId}`,
    "aria-controls": contentId,
    "aria-expanded": open,
    disabled: disabled || undefined,
  };
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...trigger,
      ...props,
      className: cn(props.className, children.props.className),
    } as React.Attributes);
  }
  return (
    <button type="button" {...trigger} {...props}>
      {children}
    </button>
  );
}

function CollapsibleContent({ className, ...props }: React.ComponentProps<"div">) {
  const { contentId, open } = useCollapsible();
  return (
    <div
      data-slot="collapsible-content"
      data-state={open ? "open" : "closed"}
      id={contentId}
      className={cn("collapse", open && "show", className)}
      {...props}
    />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
