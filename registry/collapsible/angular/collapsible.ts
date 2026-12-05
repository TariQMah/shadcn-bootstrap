import { DestroyRef, Directive, ElementRef, booleanAttribute, computed, inject, input, model } from "@angular/core";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * <div sbCollapsible [(open)]="open">
 *   <button sbButton variant="ghost" size="icon-sm" sbCollapsibleTrigger>…</button>
 *   <div sbCollapsibleContent>…</div>
 * </div>
 * Bootstrap's Collapse plugin opens and closes the content (data-bs-toggle="collapse" on the trigger);
 * `open` mirrors its show/hide events. Put sbCollapsibleTrigger on any element (shadcn's asChild).
 */
@Directive({
  selector: "[sbCollapsible]",
  host: { class: "collapsible", "data-slot": "collapsible", "[attr.data-state]": "open() ? 'open' : 'closed'" },
})
export class SbCollapsible {
  readonly open = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly contentId = `sb-collapsible-${nextId++}`;

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const listener = (event: Event) => {
      // Nested collapsibles bubble their events through this one; only follow our own content.
      if ((event.target as HTMLElement).id === this.contentId) this.open.set(event.type.startsWith("show"));
    };
    el.addEventListener("show.bs.collapse", listener);
    el.addEventListener("hide.bs.collapse", listener);
    inject(DestroyRef).onDestroy(() => {
      el.removeEventListener("show.bs.collapse", listener);
      el.removeEventListener("hide.bs.collapse", listener);
    });
  }
}

@Directive({
  selector: "[sbCollapsibleTrigger]",
  host: {
    "data-slot": "collapsible-trigger",
    "data-bs-toggle": "collapse",
    "[attr.data-bs-target]": "'#' + collapsible.contentId",
    "[attr.aria-controls]": "collapsible.contentId",
    "[attr.aria-expanded]": "collapsible.open()",
    "[attr.data-state]": "collapsible.open() ? 'open' : 'closed'",
    "[attr.disabled]": "collapsible.disabled() || null",
    "[attr.type]": "buttonType()",
  },
})
export class SbCollapsibleTrigger {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
  protected readonly collapsible = inject(SbCollapsible);
}

@Directive({
  selector: "[sbCollapsibleContent]",
  host: {
    class: "collapse",
    "data-slot": "collapsible-content",
    "[id]": "collapsible.contentId",
    "[class.show]": "collapsible.open()",
    "[attr.data-state]": "collapsible.open() ? 'open' : 'closed'",
  },
})
export class SbCollapsibleContent {
  protected readonly collapsible = inject(SbCollapsible);
}

export const SbCollapsibleImports = [SbCollapsible, SbCollapsibleTrigger, SbCollapsibleContent] as const;
