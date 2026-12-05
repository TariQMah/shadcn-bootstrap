import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input } from "@angular/core";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <sb-dialog>
 *   <button sbButton variant="outline" sbDialogTrigger>Open</button>
 *   <dialog sbDialogContent>
 *     <sb-dialog-header>
 *       <h2 sbDialogTitle>Edit profile</h2>
 *       <p sbDialogDescription>…</p>
 *     </sb-dialog-header>
 *     <sb-dialog-footer><button sbButton sbDialogClose variant="outline">Cancel</button></sb-dialog-footer>
 *   </dialog>
 * </sb-dialog>
 * Bootstrap's Dialog plugin opens and closes it; these only link the parts by id.
 * Open from code with bootstrap.Dialog.getOrCreateInstance("#" + id).show(). An id set on <sb-dialog>
 * lands on the <dialog> only, not on the host.
 */
@Component({
  selector: "sb-dialog",
  host: { "data-slot": "dialog", style: "display: contents", "[attr.id]": "null" },
  template: "<ng-content />",
})
export class SbDialog {
  readonly id = input(`sb-dialog-${nextId++}`);
}

@Directive({
  selector: "[sbDialogTrigger]",
  host: {
    "data-slot": "dialog-trigger",
    "data-bs-toggle": "dialog",
    "aria-haspopup": "dialog",
    "[attr.data-bs-target]": "dialog ? '#' + dialog.id() : null",
    "[attr.aria-controls]": "dialog?.id()",
    "[attr.type]": "buttonType()",
  },
})
export class SbDialogTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly dialog = inject(SbDialog, { optional: true });
}

@Directive({
  selector: "[sbDialogClose]",
  host: { "data-slot": "dialog-close", "data-bs-dismiss": "dialog", "[attr.type]": "buttonType()" },
})
export class SbDialogClose {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

@Component({
  selector: "dialog[sbDialogContent]",
  host: {
    class: "dialog",
    "data-slot": "dialog-content",
    "[attr.id]": "dialog?.id()",
    "[attr.aria-labelledby]": "dialog ? dialog.id() + '-title' : null",
    "[attr.aria-describedby]": "dialog ? dialog.id() + '-description' : null",
  },
  template: `<ng-content />
    @if (showCloseButton()) {
      <button type="button" data-slot="dialog-close" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
    }`,
})
export class SbDialogContent {
  protected readonly dialog = inject(SbDialog, { optional: true });
  readonly showCloseButton = input(true, { transform: booleanAttribute });
}

@Component({
  selector: "sb-dialog-header",
  host: { class: "dialog-header", "data-slot": "dialog-header" },
  template: "<ng-content />",
})
export class SbDialogHeader {}

@Component({
  selector: "sb-dialog-footer",
  host: { class: "dialog-footer", "data-slot": "dialog-footer" },
  template: `<ng-content />
    @if (showCloseButton()) {
      <button type="button" data-slot="dialog-close" class="btn btn-outline" data-bs-dismiss="dialog">Close</button>
    }`,
})
export class SbDialogFooter {
  readonly showCloseButton = input(false, { transform: booleanAttribute });
}

@Directive({
  selector: "[sbDialogTitle]",
  host: { class: "dialog-title", "data-slot": "dialog-title", "[attr.id]": "dialog ? dialog.id() + '-title' : null" },
})
export class SbDialogTitle {
  protected readonly dialog = inject(SbDialog, { optional: true });
}

@Directive({
  selector: "[sbDialogDescription]",
  host: {
    class: "dialog-description",
    "data-slot": "dialog-description",
    "[attr.id]": "dialog ? dialog.id() + '-description' : null",
  },
})
export class SbDialogDescription {
  protected readonly dialog = inject(SbDialog, { optional: true });
}

export const SbDialogImports = [
  SbDialog,
  SbDialogTrigger,
  SbDialogClose,
  SbDialogContent,
  SbDialogHeader,
  SbDialogFooter,
  SbDialogTitle,
  SbDialogDescription,
] as const;
