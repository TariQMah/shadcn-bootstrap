import { Component, booleanAttribute, computed, input, model, numberAttribute } from "@angular/core";

/** <sb-slider inputId="volume" [(value)]="volume" [max]="100" [step]="1" />. Single thumb. */
@Component({
  selector: "sb-slider",
  host: {
    class: "form-range",
    "data-slot": "slider",
    "[style.--bs-range-fill]": "fill()",
    // The aria-* inputs belong to the inner <input>, not the host.
    "[attr.aria-label]": "null",
    "[attr.aria-labelledby]": "null",
    "[attr.aria-describedby]": "null",
    "[attr.aria-invalid]": "null",
  },
  template: `<input
    type="range"
    class="form-range-input"
    [attr.id]="inputId()"
    [attr.name]="name()"
    [attr.aria-label]="ariaLabel()"
    [attr.aria-labelledby]="ariaLabelledby()"
    [attr.aria-describedby]="ariaDescribedby()"
    [attr.aria-invalid]="ariaInvalid()"
    [min]="min()"
    [max]="max()"
    [step]="step()"
    [value]="current()"
    [disabled]="disabled()"
    (input)="value.set($any($event.target).valueAsNumber)"
  />`,
})
export class SbSlider {
  /** Starts at min when no value is given. */
  readonly value = model<number>();
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** id for the inner <input>, so <label for> can point at it. */
  readonly inputId = input<string>();
  readonly name = input<string>();
  readonly ariaLabel = input<string>(undefined, { alias: "aria-label" });
  readonly ariaLabelledby = input<string>(undefined, { alias: "aria-labelledby" });
  readonly ariaDescribedby = input<string>(undefined, { alias: "aria-describedby" });
  readonly ariaInvalid = input<boolean | "true" | "false">(undefined, { alias: "aria-invalid" });
  protected readonly current = computed(() => this.value() ?? this.min());
  protected readonly fill = computed(() => {
    const span = this.max() - this.min();
    return span > 0 ? (this.current() - this.min()) / span : 0;
  });
}
