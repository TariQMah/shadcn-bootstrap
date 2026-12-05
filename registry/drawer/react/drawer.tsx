"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type DrawerDirection = "top" | "bottom" | "left" | "right";

// left/right map to Bootstrap's logical start/end, so they swap sides under dir="rtl".
const placements = { top: "drawer-top", bottom: "drawer-bottom", left: "drawer-start", right: "drawer-end" } as const;

// Bootstrap's Drawer plugin (native <dialog>, data-bs-toggle / data-bs-dismiss, swipe to
// dismiss) opens and closes it. These components only link the parts by id.
const DrawerContext = React.createContext<{ id: string; direction: DrawerDirection } | null>(null);

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Drawer.getOrCreateInstance("#id").show()`. */
function Drawer({
  id,
  direction = "bottom",
  children,
}: {
  id?: string;
  direction?: DrawerDirection;
  children?: React.ReactNode;
}) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `drawer-${generated}`, direction }), [id, generated, direction]);
  return <DrawerContext value={value}>{children}</DrawerContext>;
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

function DrawerTrigger({ asChild = false, children, ...props }: SlotProps) {
  const id = React.use(DrawerContext)?.id;
  return slot(asChild, children, {
    ...props,
    "data-slot": "drawer-trigger",
    "data-bs-toggle": "drawer",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog",
    "aria-controls": id,
  });
}

function DrawerClose({ asChild = false, children, ...props }: SlotProps) {
  return slot(asChild, children, { ...props, "data-slot": "drawer-close", "data-bs-dismiss": "drawer" });
}

function DrawerContent({ className, children, ...props }: React.ComponentProps<"dialog">) {
  const drawer = React.use(DrawerContext);
  const id = drawer?.id;
  return (
    <dialog
      data-slot="drawer-content"
      data-direction={drawer?.direction ?? "bottom"}
      id={id}
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      className={cn("drawer", placements[drawer?.direction ?? "bottom"], className)}
      {...props}
    >
      <div className="drawer-handle" aria-hidden="true" />
      {children}
    </dialog>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="drawer-header" className={cn("drawer-header", className)} {...props} />;
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="drawer-footer" className={cn("drawer-footer", className)} {...props} />;
}

function DrawerTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = React.use(DrawerContext)?.id;
  return <h2 data-slot="drawer-title" id={id && `${id}-title`} className={cn("drawer-title", className)} {...props} />;
}

function DrawerDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = React.use(DrawerContext)?.id;
  return (
    <p data-slot="drawer-description" id={id && `${id}-description`} className={cn("drawer-description", className)} {...props} />
  );
}

export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger };
