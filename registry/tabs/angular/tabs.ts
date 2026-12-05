import { Component, DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, computed, inject, input, model } from "@angular/core";
import type { Tab as BootstrapTab } from "bootstrap";

let nextId = 0;

// Values become part of element ids that Bootstrap looks up with querySelector.
const idPart = (value: string) => value.replace(/[^\w-]/g, "_");

/**
 * <sb-tabs [(value)]="tab">
 *   <sb-tabs-list>
 *     <button sbTabsTrigger value="account">Account</button>
 *     <button sbTabsTrigger value="password">Password</button>
 *   </sb-tabs-list>
 *   <sb-tabs-content value="account">…</sb-tabs-content>
 *   <sb-tabs-content value="password">…</sb-tabs-content>
 * </sb-tabs>
 * Bootstrap's tab plugin switches panes on click; each sbTabsTrigger creates its Tab instance after
 * render, which binds the arrow, Home and End keys. `value` follows it.
 */
@Component({
  selector: "sb-tabs",
  host: {
    class: "tabs",
    "data-slot": "tabs",
    "[attr.data-orientation]": "orientation()",
    "[class.tabs-vertical]": "orientation() === 'vertical'",
    "(shown.bs.tab)": "onShown($event)",
  },
  template: "<ng-content />",
})
export class SbTabs {
  readonly value = model<string | undefined>(undefined);
  readonly orientation = input<"horizontal" | "vertical">("horizontal");
  readonly baseId = `sb-tabs-${nextId++}`;
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  ids(value: string) {
    const base = `${this.baseId}-${idPart(value)}`;
    return { trigger: `${base}-trigger`, content: `${base}-content` };
  }

  protected onShown(event: Event) {
    const trigger = event.target as HTMLElement;
    const next = trigger.dataset["value"];
    if (trigger.closest("[data-slot=tabs]") === this.el.nativeElement && next !== undefined) this.value.set(next);
  }
}

@Component({
  selector: "sb-tabs-list",
  host: {
    class: "nav tabs-list",
    "data-slot": "tabs-list",
    role: "tablist",
    "[attr.data-variant]": "variant()",
    "[attr.aria-orientation]": "tabs?.orientation()",
    "[class.tabs-list-line]": "variant() === 'line'",
  },
  template: "<ng-content />",
})
export class SbTabsList {
  readonly variant = input<"default" | "line">("default");
  protected readonly tabs = inject(SbTabs, { optional: true });
}

@Directive({
  selector: "button[sbTabsTrigger]",
  host: {
    type: "button",
    class: "nav-link",
    "data-slot": "tabs-trigger",
    "data-bs-toggle": "tab",
    role: "tab",
    "[attr.data-value]": "value()",
    "[attr.id]": "ids().trigger",
    "[attr.data-bs-target]": "'#' + ids().content",
    "[attr.aria-controls]": "ids().content",
    "[attr.aria-selected]": "active()",
    "[attr.tabindex]": "active() ? null : -1",
    "[class.active]": "active()",
    "[disabled]": "disabled()",
  },
})
export class SbTabsTrigger {
  readonly value = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  private readonly tabs = inject(SbTabs, { optional: true });
  protected readonly ids = computed(() => this.tabs?.ids(this.value()) ?? { trigger: null, content: null });
  protected readonly active = computed(() => this.tabs?.value() === this.value());

  constructor() {
    // Bootstrap only creates Tab instances on click (or for active tabs at page load), and the
    // keyboard handler lives on the instance. Its JS is ESM and reads `document`: load it after render.
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: BootstrapTab | undefined;
    let destroyed = false;
    afterNextRender(async () => {
      const { Tab } = await import("bootstrap");
      if (destroyed) return;
      instance = Tab.getOrCreateInstance(el);
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      instance?.dispose();
    });
  }
}

@Component({
  selector: "sb-tabs-content",
  host: {
    class: "tab-pane",
    "data-slot": "tabs-content",
    role: "tabpanel",
    tabindex: "0",
    "[attr.data-value]": "value()",
    "[attr.id]": "ids().content",
    "[attr.aria-labelledby]": "ids().trigger",
    "[class.active]": "tabs?.value() === value()",
  },
  template: "<ng-content />",
})
export class SbTabsContent {
  readonly value = input.required<string>();
  protected readonly tabs = inject(SbTabs, { optional: true });
  protected readonly ids = computed(() => this.tabs?.ids(this.value()) ?? { trigger: null, content: null });
}

export const SbTabsImports = [SbTabs, SbTabsList, SbTabsTrigger, SbTabsContent] as const;
