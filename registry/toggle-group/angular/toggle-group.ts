import { Component, Directive, ElementRef, booleanAttribute, computed, effect, inject, input, numberAttribute } from "@angular/core";
import { toggleVariants, type ToggleSize, type ToggleVariant } from "./toggle";

/**
 * <sb-toggle-group type="single" variant="outline" aria-label="Text alignment" [spacing]="0">
 *   <label sbToggleGroupItem><input type="radio" name="align" value="left" [(ngModel)]="align">Left</label>
 * </sb-toggle-group>
 * Items wrap a native radio (type="single", the default) or checkbox (type="multiple"), so forms work as usual.
 * Items inherit the group's variant, size and disabled; their own values win.
 * `spacing` is the gap between items in 0.25rem steps (default 2); 0 joins them into one control.
 */
@Component({
  selector: "sb-toggle-group",
  host: {
    class: "toggle-group",
    "data-slot": "toggle-group",
    "[attr.role]": "type() === 'single' ? 'radiogroup' : 'group'",
    "[attr.data-spacing]": "spacing()",
    "[class.btn-group]": "spacing() === 0",
    "[style.--sb-toggle-group-spacing]": "spacing() !== 0 && spacing() !== 2 ? spacing() : null",
  },
  template: "<ng-content />",
})
export class SbToggleGroup {
  readonly type = input<"single" | "multiple">("single");
  readonly variant = input<ToggleVariant>();
  readonly size = input<ToggleSize>();
  readonly disabled = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v === undefined ? undefined : booleanAttribute(v)),
  });
  readonly spacing = input(2, { transform: numberAttribute });
}

@Directive({ selector: "label[sbToggleGroupItem]", host: { "data-slot": "toggle-group-item", "[class]": "classes()" } })
export class SbToggleGroupItem {
  private readonly group = inject(SbToggleGroup, { optional: true });
  readonly variant = input<ToggleVariant>();
  readonly size = input<ToggleSize>();
  /** Disables the wrapped input. Leave it unset to let ngModel or reactive forms decide. */
  readonly disabled = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v === undefined ? undefined : booleanAttribute(v)),
  });
  protected readonly classes = computed(
    () => `${toggleVariants({ variant: this.variant() ?? this.group?.variant(), size: this.size() ?? this.group?.size() })} btn-check`,
  );

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    effect(() => {
      const disabled = this.disabled() ?? this.group?.disabled();
      const field = el.querySelector("input");
      if (disabled !== undefined && field) field.disabled = disabled;
    });
  }
}

export const SbToggleGroupImports = [SbToggleGroup, SbToggleGroupItem] as const;
