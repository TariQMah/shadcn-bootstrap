"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Bootstrap's Dialog plugin (native <dialog>, data-bs-toggle / data-bs-dismiss) opens and
// closes it. These components only link the trigger, content, title and description by id.
const DialogContext = React.createContext<{ id: string } | null>(null);

function useDialogId() {
  return React.use(DialogContext)?.id;
}

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Dialog.getOrCreateInstance("#id").show()`. */
function Dialog({ id, children }: { id?: string; children?: React.ReactNode }) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `dialog-${generated}` }), [id, generated]);
  return <DialogContext value={value}>{children}</DialogContext>;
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

function DialogTrigger({ asChild = false, children, ...props }: SlotProps) {
  const id = useDialogId();
  return slot(asChild, children, {
    ...props,
    "data-slot": "dialog-trigger",
    "data-bs-toggle": "dialog",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog",
    "aria-controls": id,
  });
}

function DialogClose({ asChild = false, children, ...props }: SlotProps) {
  return slot(asChild, children, { ...props, "data-slot": "dialog-close", "data-bs-dismiss": "dialog" });
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<"dialog"> & { showCloseButton?: boolean }) {
  const id = useDialogId();
  return (
    <dialog
      data-slot="dialog-content"
      id={id}
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      className={cn("dialog", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <button type="button" data-slot="dialog-close" className="btn-close" data-bs-dismiss="dialog" aria-label="Close" />
      )}
    </dialog>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("dialog-header", className)} {...props} />;
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  return (
    <div data-slot="dialog-footer" className={cn("dialog-footer", className)} {...props}>
      {children}
      {showCloseButton && (
        <button type="button" data-slot="dialog-close" className="btn btn-outline" data-bs-dismiss="dialog">
          Close
        </button>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = useDialogId();
  return <h2 data-slot="dialog-title" id={id && `${id}-title`} className={cn("dialog-title", className)} {...props} />;
}

function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = useDialogId();
  return (
    <p data-slot="dialog-description" id={id && `${id}-description`} className={cn("dialog-description", className)} {...props} />
  );
}

export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger };
