import { Component, computed, input, numberAttribute } from "@angular/core";

// Ratios with a Bootstrap utility class; any other ratio sets --bs-ratio inline.
const ratioClasses: [number, string][] = [
  [1, "ratio-1x1"],
  [4 / 3, "ratio-4x3"],
  [16 / 9, "ratio-16x9"],
  [21 / 9, "ratio-21x9"],
];

export function aspectRatioClass(ratio: number) {
  return ratioClasses.find(([value]) => Math.abs(value - ratio) < 0.001)?.[1];
}

/** <sb-aspect-ratio [ratio]="16 / 9"><img src="…" alt="…" /></sb-aspect-ratio> */
@Component({
  selector: "sb-aspect-ratio",
  host: {
    "data-slot": "aspect-ratio",
    "[class]": "classes()",
    "[style.--bs-ratio]": "ratioClass() ? null : ratio()",
  },
  template: "<ng-content />",
})
export class SbAspectRatio {
  /** Width divided by height. Defaults to 1. */
  readonly ratio = input(1, { transform: numberAttribute });
  protected readonly ratioClass = computed(() => aspectRatioClass(this.ratio()));
  protected readonly classes = computed(() => ["aspect-ratio", this.ratioClass()].filter(Boolean).join(" "));
}
