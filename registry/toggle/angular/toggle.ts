import { Directive, computed, input, model } from "@angular/core";

const variants = { default: "", outline: "toggle-outline" } as const;
const sizes = { default: "", sm: "btn-sm", lg: "btn-lg" } as const;

export type ToggleVariant = keyof typeof variants;
export type ToggleSize = keyof typeof sizes;

export function toggleVariants({ variant = "default", size = "default" }: { variant?: ToggleVariant; size?: ToggleSize } = {}) {
  return ["btn toggle", variants[variant], sizes[size]].filter(Boolean).join(" ");
}

/** <button sbToggle variant="outline" [(pressed)]="bold" aria-label="Bold"> */
@Directive({
  selector: "button[sbToggle]",
  host: {
    type: "button",
    "data-slot": "toggle",
    "[class]": "classes()",
    "[attr.aria-pressed]": "pressed()",
    "(click)": "pressed.set(!pressed())",
  },
})
export class SbToggle {
  readonly pressed = model(false);
  readonly variant = input<ToggleVariant>("default");
  readonly size = input<ToggleSize>("default");
  protected readonly classes = computed(() => toggleVariants({ variant: this.variant(), size: this.size() }));
}
