import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

// Sonner's look on Bootstrap's .toast. These components render the markup; Bootstrap's JS
// hides a toast from data-bs-dismiss="toast" and shows one with
// Toast.getOrCreateInstance(element).show() (autohide after data-bs-delay, default 5000ms).

const positions = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] as const;

type ToasterProps = React.ComponentProps<"section"> & {
  /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
  position?: (typeof positions)[number] | "static";
  /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
  expand?: boolean;
};

function Toaster({ className, position = "bottom-right", expand = false, ...props }: ToasterProps) {
  return (
    <section
      data-slot="toaster"
      aria-label="Notifications"
      aria-live="polite"
      aria-relevant="additions text"
      data-position={position === "static" ? undefined : position}
      className={cn("toast-container", !expand && "toast-container-stacked", className)}
      {...props}
    />
  );
}

const variants = {
  default: "",
  success: "theme-success",
  info: "theme-info",
  warning: "theme-warning",
  error: "theme-danger",
} as const;

export type ToastVariant = keyof typeof variants;

type ToastProps = React.ComponentProps<"div"> & {
  /** Sonner's richColors for each type. */
  variant?: ToastVariant;
  /** Rendered shown (Bootstrap's .show). */
  open?: boolean;
};

/** Announced through the Toaster's live region, so it has no live attributes of its own. */
function Toast({ className, variant = "default", open = true, ...props }: ToastProps) {
  return (
    <div
      data-slot="toast"
      className={cn("toast", open && "show", variants[variant], className)}
      {...props}
    />
  );
}

function ToastTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="toast-title" className={cn("toast-title", className)} {...props} />;
}

function ToastDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="toast-description" className={cn("toast-description", className)} {...props} />;
}

/** Sonner's action button. Closes the toast after its onClick. */
function ToastAction({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="toast-action"
      data-bs-dismiss="toast"
      className={buttonVariants({ size: "sm", className: cn("toast-action", className) })}
      {...props}
    />
  );
}

function ToastClose({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="toast-close"
      data-bs-dismiss="toast"
      aria-label="Close"
      className={cn("toast-close", className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  );
}

export { Toaster, Toast, ToastTitle, ToastDescription, ToastAction, ToastClose };
