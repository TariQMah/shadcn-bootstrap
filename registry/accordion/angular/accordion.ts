import { Component, Directive, booleanAttribute, computed, inject, input, model } from "@angular/core";

let nextId = 0;

/**
 * <div sbAccordion type="single" [(value)]="open">
 *   <details sbAccordionItem value="shipping">
 *     <summary sbAccordionTrigger>What are your shipping options?</summary>
 *     <div sbAccordionContent>…</div>
 *   </details>
 * </div>
 * Items are native <details>: the browser opens and closes them. type="single" gives every item the
 * same `name`, which makes them exclusive. `value` is a string (single) or string[] (multiple);
 * set it once for a default, or bind [(value)]. `collapsible` is accepted for shadcn compatibility.
 */
@Directive({ selector: "[sbAccordion]", host: { class: "accordion", "data-slot": "accordion" } })
export class SbAccordion {
  readonly type = input<"single" | "multiple">("single");
  readonly collapsible = input(true, { transform: booleanAttribute });
  readonly value = model<string | string[]>();
  readonly name = `sb-accordion-${nextId++}`;

  isOpen(item: string): boolean {
    const v = this.value();
    return Array.isArray(v) ? v.includes(item) : v === item;
  }

  toggled(item: string, open: boolean): void {
    if (open === this.isOpen(item)) return;
    const current = this.value();
    if (this.type() === "multiple") {
      const list = Array.isArray(current) ? current.filter((v) => v !== item) : [];
      this.value.set(open ? [...list, item] : list);
    } else if (open) {
      this.value.set(item);
    } else if (current === item) {
      this.value.set("");
    }
  }
}

@Directive({
  selector: "details[sbAccordionItem]",
  host: {
    class: "accordion-item",
    "data-slot": "accordion-item",
    "[attr.name]": "name()",
    "[open]": "open()",
    "(toggle)": "accordion?.toggled(value(), $any($event.target).open)",
  },
})
export class SbAccordionItem {
  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly accordion = inject(SbAccordion, { optional: true });
  protected readonly name = computed(() => (this.accordion?.type() === "single" ? this.accordion.name : null));
  protected readonly open = computed(() => this.accordion?.isOpen(this.value()) ?? false);
}

@Component({
  selector: "summary[sbAccordionTrigger]",
  host: {
    class: "accordion-header",
    "data-slot": "accordion-trigger",
    "[attr.aria-disabled]": "item?.disabled() || null",
    "[attr.tabindex]": "item?.disabled() ? -1 : null",
    // A disabled item stays shut: cancel the click (keyboard activation also arrives as one).
    "(click)": "item?.disabled() && $event.preventDefault()",
  },
  template: `<ng-content /><svg
      class="accordion-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    ><path d="m6 9 6 6 6-6" /></svg>`,
})
export class SbAccordionTrigger {
  protected readonly item = inject(SbAccordionItem, { optional: true });
}

@Directive({ selector: "div[sbAccordionContent]", host: { class: "accordion-body", "data-slot": "accordion-content" } })
export class SbAccordionContent {}

export const SbAccordionImports = [SbAccordion, SbAccordionItem, SbAccordionTrigger, SbAccordionContent] as const;
