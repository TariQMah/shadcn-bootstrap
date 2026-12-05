"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

// Bootstrap's Dialog plugin opens and closes it. data-bs-backdrop="static" keeps a click
// outside from closing it; Escape, Cancel and Action close it.
const AlertDialogContext = React.createContext<{ id: string } | null>(null);

function useAlertDialogId() {
  return React.use(AlertDialogContext)?.id;
}

/** Renders no element. Pass `id` to open it from elsewhere: `bootstrap.Dialog.getOrCreateInstance("#id").show()`. */
function AlertDialog({ id, children }: { id?: string; children?: React.ReactNode }) {
  // useId() can hold characters that are not valid in a selector (":r0:" in React 19.0), and the
  // id is used as one in data-bs-target, so keep only word characters.
  const generated = React.useId().replace(/[^\w-]/g, "");
  const value = React.useMemo(() => ({ id: id ?? `alert-dialog-${generated}` }), [id, generated]);
  return <AlertDialogContext value={value}>{children}</AlertDialogContext>;
}

function AlertDialogTrigger({
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. a <Button>) with these attributes instead of a <button>. */
  asChild?: boolean;
}) {
  const id = useAlertDialogId();
  const triggerProps = {
    ...props,
    "data-slot": "alert-dialog-trigger",
    "data-bs-toggle": "dialog",
    "data-bs-target": id ? `#${id}` : undefined,
    "aria-haspopup": "dialog" as const,
    "aria-controls": id,
  };
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, triggerProps as React.Attributes);
  return (
    <button type="button" {...triggerProps}>
      {children}
    </button>
  );
}

function AlertDialogContent({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"dialog"> & { size?: "default" | "sm" }) {
  const id = useAlertDialogId();
  return (
    <dialog
      data-slot="alert-dialog-content"
      data-size={size}
      id={id}
      role="alertdialog"
      data-bs-backdrop="static"
      aria-labelledby={id && `${id}-title`}
      aria-describedby={id && `${id}-description`}
      className={cn("dialog alert-dialog", size === "sm" && "dialog-sm", className)}
      {...props}
    />
  );
}

function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("dialog-header", className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-footer" className={cn("dialog-footer", className)} {...props} />;
}

function AlertDialogMedia({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-media" className={cn("alert-dialog-media", className)} {...props} />;
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const id = useAlertDialogId();
  return <h2 data-slot="alert-dialog-title" id={id && `${id}-title`} className={cn("dialog-title", className)} {...props} />;
}

function AlertDialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  const id = useAlertDialogId();
  return (
    <p
      data-slot="alert-dialog-description"
      id={id && `${id}-description`}
      className={cn("dialog-description", className)}
      {...props}
    />
  );
}

type ActionProps = React.ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

function AlertDialogAction({ className, variant = "default", size = "default", ...props }: ActionProps) {
  return (
    <button
      type="button"
      data-slot="alert-dialog-action"
      data-bs-dismiss="dialog"
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }: ActionProps) {
  return (
    <button
      type="button"
      data-slot="alert-dialog-cancel"
      data-bs-dismiss="dialog"
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
};
