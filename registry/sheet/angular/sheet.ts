import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input } from "@angular/core";

export type SheetSide = "top" | "right" | "bottom" | "left";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <sb-sheet>
 *   <button sbButton variant="outline" sbSheetTrigger>Open</button>
 *   <dialog sbSheetContent side="right">
 *     <sb-sheet-header>
 *       <h2 sbSheetTitle>Edit profile</h2>
 *       <p sbSheetDescription>…</p>
 *     </sb-sheet-header>
 *     <sb-sheet-footer><button sbButton sbSheetClose variant="outline">Close</button></sb-sheet-footer>
 *   </dialog>
 * </sb-sheet>
 * Bootstrap's Drawer plugin opens and closes it. Open from code with
 * bootstrap.Drawer.getOrCreateInstance("#" + id).show(). An id set on <sb-sheet> lands on the <dialog>
 * only, not on the host. sbSheetTitle is required (aria-labelledby); sbSheetDescription is optional.
 */
@Component({
  selector: "sb-sheet",
  host: { "data-slot": "sheet", style: "display: contents", "[attr.id]": "null" },
  template: "<ng-content />",
})
export class SbSheet {
  readonly id = input(`sb-sheet-${nextId++}`);
}

@Directive({
  selector: "[sbSheetTrigger]",
  host: {
    "data-slot": "sheet-trigger",
    "data-bs-toggle": "drawer",
    "aria-haspopup": "dialog",
    "[attr.data-bs-target]": "sheet ? '#' + sheet.id() : null",
    "[attr.aria-controls]": "sheet?.id()",
    "[attr.type]": "buttonType()",
  },
})
export class SbSheetTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly sheet = inject(SbSheet, { optional: true });
}

@Directive({
  selector: "[sbSheetClose]",
  host: { "data-slot": "sheet-close", "data-bs-dismiss": "drawer", "[attr.type]": "buttonType()" },
})
export class SbSheetClose {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

@Component({
  selector: "dialog[sbSheetContent]",
  host: {
    class: "drawer sheet",
    "data-slot": "sheet-content",
    "[attr.data-side]": "side()",
    // right/left map to Bootstrap's logical end/start, so they swap sides under dir="rtl".
    "[class.drawer-top]": "side() === 'top'",
    "[class.drawer-end]": "side() === 'right'",
    "[class.drawer-bottom]": "side() === 'bottom'",
    "[class.drawer-start]": "side() === 'left'",
    "[attr.id]": "sheet?.id()",
    "[attr.aria-labelledby]": "sheet ? sheet.id() + '-title' : null",
    "[attr.aria-describedby]": "sheet ? sheet.id() + '-description' : null",
  },
  template: `<ng-content />
    @if (showCloseButton()) {
      <button type="button" data-slot="sheet-close" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
    }`,
})
export class SbSheetContent {
  protected readonly sheet = inject(SbSheet, { optional: true });
  readonly side = input<SheetSide>("right");
  readonly showCloseButton = input(true, { transform: booleanAttribute });
}

@Component({
  selector: "sb-sheet-header",
  host: { class: "drawer-header", "data-slot": "sheet-header" },
  template: "<ng-content />",
})
export class SbSheetHeader {}

@Component({
  selector: "sb-sheet-footer",
  host: { class: "drawer-footer", "data-slot": "sheet-footer" },
  template: "<ng-content />",
})
export class SbSheetFooter {}

@Directive({
  selector: "[sbSheetTitle]",
  host: { class: "drawer-title", "data-slot": "sheet-title", "[attr.id]": "sheet ? sheet.id() + '-title' : null" },
})
export class SbSheetTitle {
  protected readonly sheet = inject(SbSheet, { optional: true });
}

@Directive({
  selector: "[sbSheetDescription]",
  host: {
    class: "drawer-description",
    "data-slot": "sheet-description",
    "[attr.id]": "sheet ? sheet.id() + '-description' : null",
  },
})
export class SbSheetDescription {
  protected readonly sheet = inject(SbSheet, { optional: true });
}

export const SbSheetImports = [
  SbSheet,
  SbSheetTrigger,
  SbSheetClose,
  SbSheetContent,
  SbSheetHeader,
  SbSheetFooter,
  SbSheetTitle,
  SbSheetDescription,
] as const;
