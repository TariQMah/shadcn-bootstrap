import { Component, Directive, ElementRef, computed, inject, input } from "@angular/core";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <sb-alert-dialog>
 *   <button sbButton variant="outline" sbAlertDialogTrigger>Show Dialog</button>
 *   <dialog sbAlertDialogContent>
 *     <sb-alert-dialog-header>
 *       <h2 sbAlertDialogTitle>Are you absolutely sure?</h2>
 *       <p sbAlertDialogDescription>…</p>
 *     </sb-alert-dialog-header>
 *     <sb-alert-dialog-footer>
 *       <button sbAlertDialogCancel>Cancel</button>
 *       <button sbAlertDialogAction>Continue</button>
 *     </sb-alert-dialog-footer>
 *   </dialog>
 * </sb-alert-dialog>
 * Bootstrap's Dialog plugin opens and closes it. A click outside doesn't close it; Escape,
 * Cancel and Action do. Open from code with bootstrap.Dialog.getOrCreateInstance("#" + id).show().
 * An id set on <sb-alert-dialog> lands on the <dialog> only, not on the host.
 */
@Component({
  selector: "sb-alert-dialog",
  host: { "data-slot": "alert-dialog", style: "display: contents", "[attr.id]": "null" },
  template: "<ng-content />",
})
export class SbAlertDialog {
  readonly id = input(`sb-alert-dialog-${nextId++}`);
}

@Directive({
  selector: "[sbAlertDialogTrigger]",
  host: {
    "data-slot": "alert-dialog-trigger",
    "data-bs-toggle": "dialog",
    "aria-haspopup": "dialog",
    "[attr.data-bs-target]": "dialog ? '#' + dialog.id() : null",
    "[attr.aria-controls]": "dialog?.id()",
    "[attr.type]": "buttonType()",
  },
})
export class SbAlertDialogTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly dialog = inject(SbAlertDialog, { optional: true });
}

@Directive({
  selector: "dialog[sbAlertDialogContent]",
  host: {
    class: "dialog alert-dialog",
    role: "alertdialog",
    "data-bs-backdrop": "static",
    "data-slot": "alert-dialog-content",
    "[attr.data-size]": "size()",
    "[class.dialog-sm]": "size() === 'sm'",
    "[attr.id]": "dialog?.id()",
    "[attr.aria-labelledby]": "dialog ? dialog.id() + '-title' : null",
    "[attr.aria-describedby]": "dialog ? dialog.id() + '-description' : null",
  },
})
export class SbAlertDialogContent {
  protected readonly dialog = inject(SbAlertDialog, { optional: true });
  readonly size = input<"default" | "sm">("default");
}

@Component({
  selector: "sb-alert-dialog-header",
  host: { class: "dialog-header", "data-slot": "alert-dialog-header" },
  template: "<ng-content />",
})
export class SbAlertDialogHeader {}

@Component({
  selector: "sb-alert-dialog-footer",
  host: { class: "dialog-footer", "data-slot": "alert-dialog-footer" },
  template: "<ng-content />",
})
export class SbAlertDialogFooter {}

@Component({
  selector: "sb-alert-dialog-media",
  host: { class: "alert-dialog-media", "data-slot": "alert-dialog-media" },
  template: "<ng-content />",
})
export class SbAlertDialogMedia {}

@Directive({
  selector: "[sbAlertDialogTitle]",
  host: { class: "dialog-title", "data-slot": "alert-dialog-title", "[attr.id]": "dialog ? dialog.id() + '-title' : null" },
})
export class SbAlertDialogTitle {
  protected readonly dialog = inject(SbAlertDialog, { optional: true });
}

@Directive({
  selector: "[sbAlertDialogDescription]",
  host: {
    class: "dialog-description",
    "data-slot": "alert-dialog-description",
    "[attr.id]": "dialog ? dialog.id() + '-description' : null",
  },
})
export class SbAlertDialogDescription {
  protected readonly dialog = inject(SbAlertDialog, { optional: true });
}

/** <button sbAlertDialogAction variant="destructive">Delete</button> */
@Directive({
  selector: "button[sbAlertDialogAction]",
  host: { type: "button", "data-slot": "alert-dialog-action", "data-bs-dismiss": "dialog", "[class]": "classes()" },
})
export class SbAlertDialogAction {
  readonly variant = input<ButtonVariant>("default");
  readonly size = input<ButtonSize>("default");
  protected readonly classes = computed(() => buttonVariants({ variant: this.variant(), size: this.size() }));
}

/** <button sbAlertDialogCancel>Cancel</button> (outline by default) */
@Directive({
  selector: "button[sbAlertDialogCancel]",
  host: { type: "button", "data-slot": "alert-dialog-cancel", "data-bs-dismiss": "dialog", "[class]": "classes()" },
})
export class SbAlertDialogCancel {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("default");
  protected readonly classes = computed(() => buttonVariants({ variant: this.variant(), size: this.size() }));
}

export const SbAlertDialogImports = [
  SbAlertDialog,
  SbAlertDialogTrigger,
  SbAlertDialogContent,
  SbAlertDialogHeader,
  SbAlertDialogFooter,
  SbAlertDialogMedia,
  SbAlertDialogTitle,
  SbAlertDialogDescription,
  SbAlertDialogAction,
  SbAlertDialogCancel,
] as const;
