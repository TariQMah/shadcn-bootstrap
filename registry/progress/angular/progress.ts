import { Component, computed, input, numberAttribute } from "@angular/core";

/** <sb-progress [value]="66" aria-label="Upload progress" />. value null = indeterminate. */
@Component({
  selector: "sb-progress",
  host: {
    class: "progress",
    role: "progressbar",
    "aria-valuemin": "0",
    "data-slot": "progress",
    "[attr.aria-valuemax]": "max()",
    "[attr.aria-valuenow]": "value()",
    "[attr.data-state]": "state()",
  },
  template: `<div data-slot="progress-indicator" class="progress-bar" [style.width.%]="percent()"></div>`,
})
export class SbProgress {
  /** 0 to max. null = indeterminate (no aria-valuenow, empty bar). */
  readonly value = input<number | null, unknown>(null, {
    transform: (value: unknown) => {
      if (value == null) return null;
      const number = numberAttribute(value);
      return Number.isNaN(number) ? null : number;
    },
  });
  readonly max = input(100, { transform: numberAttribute });
  protected readonly percent = computed(() => {
    const value = this.value();
    const max = this.max();
    return value != null && max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  });
  protected readonly state = computed(() => {
    const value = this.value();
    return value == null ? "indeterminate" : value >= this.max() ? "complete" : "loading";
  });
}
