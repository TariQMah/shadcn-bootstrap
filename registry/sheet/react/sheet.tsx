"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SheetSide = "top" | "right" | "bottom" | "left";

// right/left map to Bootstrap's logical end/start, so they swap sides under dir="rtl".
const sides = { top: "drawer-top", right: "drawer-end", bottom: "drawer-bottom", left: "drawer-start" } as const;

// Bootstrap's Drawer plugin (native <dialog>, data-bs-toggle / data-bs-dismiss) opens and
// closes it. These components only link the parts by id.
const SheetContext = React.createContext<{ id: string } | null>(null);

function useSheetId() {
  return React.use(SheetContext)?.id;
}

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Drawer.getOrCreateInstance("#id").show()`. */
function Sheet({ id, children }: { id?: string; children?: React.ReactNode }) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `sheet-${generated}` }), [id, generated]);
  return <SheetContext value={value}>{children}</SheetContext>;
}

type SlotProps = React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. a <Button>) with these attributes instead of a <button>. */
  asChild?: boolean;
};

function slot(asChild: boolean, children: React.ReactNode, props: Record<string, unknown>) {
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, props as React.Attributes);
  return (
    <button type="button" {...props}>
      {children}
    </button>
  );
}

function SheetTrigger({ asChild = false, children, ...props }: SlotProps) {
  const id = useSheetId();
  return slot(asChild, children, {
    ...props,
    "data-slot": "sheet-trigger",
    "data-bs-toggle": "drawer",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog",
    "aria-controls": id,
  });
}

function SheetClose({ asChild = false, children, ...props }: SlotProps) {
  return slot(asChild, children, { ...props, "data-slot": "sheet-close", "data-bs-dismiss": "drawer" });
}

/** Labelled by its SheetTitle (required) and described by its SheetDescription (optional). */
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<"dialog"> & { side?: SheetSide; showCloseButton?: boolean }) {
  const id = useSheetId();
  return (
    <dialog
      data-slot="sheet-content"
      data-side={side}
      id={id}
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      className={cn("drawer sheet", sides[side], className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <button type="button" data-slot="sheet-close" className="btn-close" data-bs-dismiss="drawer" aria-label="Close" />
      )}
    </dialog>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("drawer-header", className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("drawer-footer", className)} {...props} />;
}

function SheetTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = useSheetId();
  return <h2 data-slot="sheet-title" id={id && `${id}-title`} className={cn("drawer-title", className)} {...props} />;
}

function SheetDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = useSheetId();
  return (
    <p data-slot="sheet-description" id={id && `${id}-description`} className={cn("drawer-description", className)} {...props} />
  );
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger };
