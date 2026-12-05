import { Component, Directive, computed, input } from "@angular/core";
import { buttonVariants } from "./button";

/**
 * <sb-toaster position="bottom-right">
 *   <sb-toast variant="success">
 *     <sb-toast-title>Event has been created</sb-toast-title>
 *     <sb-toast-description>Sunday, December 03, 2023 at 9:00 AM</sb-toast-description>
 *     <button sbToastAction>Undo</button>
 *     <button sbToastClose></button>
 *   </sb-toast>
 * </sb-toaster>
 * Sonner's look on Bootstrap's .toast. Bootstrap's JS hides a toast from data-bs-dismiss="toast"
 * and shows one with Toast.getOrCreateInstance(element).show().
 */
export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | "static";

@Component({
  selector: "sb-toaster",
  host: {
    class: "toast-container",
    role: "region",
    "aria-label": "Notifications",
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "data-slot": "toaster",
    "[attr.data-position]": "position() === 'static' ? null : position()",
    "[class.toast-container-stacked]": "!expand()",
  },
  template: "<ng-content />",
})
export class SbToaster {
  /** Pins the toaster to the viewport like Sonner; "static" keeps it in the page flow. */
  readonly position = input<ToasterPosition>("bottom-right");
  /** Always show every toast; otherwise they stack and fan out on hover (Sonner's default). */
  readonly expand = input(false);
}

const variants = {
  default: "",
  success: "theme-success",
  info: "theme-info",
  warning: "theme-warning",
  error: "theme-danger",
} as const;

export type ToastVariant = keyof typeof variants;

@Component({
  selector: "sb-toast",
  // Announced through the toaster's live region, so it has no live attributes of its own.
  host: { "data-slot": "toast", "[class]": "classes()" },
  template: "<ng-content />",
})
export class SbToast {
  /** Sonner's richColors for each type. */
  readonly variant = input<ToastVariant>("default");
  /** Rendered shown (Bootstrap's .show). */
  readonly open = input(true);
  protected readonly classes = computed(() => ["toast", this.open() ? "show" : "", variants[this.variant()]].filter(Boolean).join(" "));
}

@Component({ selector: "sb-toast-title", host: { class: "toast-title", "data-slot": "toast-title" }, template: "<ng-content />" })
export class SbToastTitle {}

@Component({ selector: "sb-toast-description", host: { class: "toast-description", "data-slot": "toast-description" }, template: "<ng-content />" })
export class SbToastDescription {}

/** Sonner's action button. Closes the toast after its click handler. */
@Directive({
  selector: "button[sbToastAction]",
  host: { type: "button", "data-slot": "toast-action", "data-bs-dismiss": "toast", "[class]": "classes" },
})
export class SbToastAction {
  protected readonly classes = `${buttonVariants({ size: "sm" })} toast-action`;
}

@Component({
  selector: "button[sbToastClose]",
  host: { type: "button", "data-slot": "toast-close", "data-bs-dismiss": "toast", "aria-label": "Close", class: "toast-close" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>`,
})
export class SbToastClose {}

export const SbToastImports = [SbToaster, SbToast, SbToastTitle, SbToastDescription, SbToastAction, SbToastClose] as const;
