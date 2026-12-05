import { Component, Directive, ElementRef, computed, inject, input } from "@angular/core";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <sb-popover>
 *   <button sbButton variant="outline" sbPopoverTrigger>Open popover</button>
 *   <sb-popover-content align="start">…</sb-popover-content>
 * </sb-popover>
 * A native popover: the browser opens it from the trigger's popovertarget, closes it on Escape or an
 * outside click, and CSS anchor positioning places it. The content must come straight after the trigger.
 * An id set on <sb-popover> lands on the content only, not on the host.
 */
@Component({ selector: "sb-popover", host: { "data-slot": "popover", "[attr.id]": "null" }, template: "<ng-content />" })
export class SbPopover {
  readonly id = input(`sb-popover-${nextId++}`);
}

@Directive({
  selector: "[sbPopoverTrigger]",
  host: { "data-slot": "popover-trigger", "[attr.popovertarget]": "popover.id()", "[attr.type]": "buttonType()" },
})
export class SbPopoverTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly popover = inject(SbPopover);
}

@Component({
  selector: "sb-popover-content",
  host: {
    class: "popover",
    popover: "auto",
    role: "dialog",
    "data-slot": "popover-content",
    "[id]": "popover.id()",
    "[attr.data-side]": "side() === 'bottom' ? null : side()",
    "[attr.data-align]": "align() === 'center' ? null : align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[style.--sb-popover-offset]": "offset()",
  },
  template: "<ng-content />",
})
export class SbPopoverContent {
  protected readonly popover = inject(SbPopover);
  readonly side = input<"top" | "right" | "bottom" | "left">("bottom");
  readonly align = input<"start" | "center" | "end">("center");
  /** Gap to the trigger in px (default 4). */
  readonly sideOffset = input<number>();
  protected readonly offset = computed(() => {
    const value = this.sideOffset();
    return value === undefined ? null : `${value}px`;
  });
}

@Component({ selector: "sb-popover-header", host: { class: "popover-header", "data-slot": "popover-header" }, template: "<ng-content />" })
export class SbPopoverHeader {}

@Component({ selector: "sb-popover-title", host: { class: "popover-title", "data-slot": "popover-title" }, template: "<ng-content />" })
export class SbPopoverTitle {}

@Component({ selector: "sb-popover-description", host: { class: "popover-description", "data-slot": "popover-description" }, template: "<ng-content />" })
export class SbPopoverDescription {}

export const SbPopoverImports = [SbPopover, SbPopoverTrigger, SbPopoverContent, SbPopoverHeader, SbPopoverTitle, SbPopoverDescription] as const;
