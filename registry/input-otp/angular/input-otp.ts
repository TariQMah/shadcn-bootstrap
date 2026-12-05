import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChildren,
  effect,
  inject,
  input,
  model,
  numberAttribute,
  output,
} from "@angular/core";
import type { OtpInput } from "bootstrap";

// The `pattern` values shadcn imports from the input-otp package, mapped to Bootstrap's three
// character sets (data-bs-type).
export const REGEXP_ONLY_DIGITS = "^\\d+$";
export const REGEXP_ONLY_CHARS = "^[a-zA-Z]+$";
export const REGEXP_ONLY_DIGITS_AND_CHARS = "^[a-zA-Z0-9]+$";

const types = {
  [REGEXP_ONLY_DIGITS]: "numeric",
  [REGEXP_ONLY_CHARS]: "alpha",
  [REGEXP_ONLY_DIGITS_AND_CHARS]: "alphanumeric",
} as const;

export type InputOTPPattern = keyof typeof types;

/** One character cell. Layout only: Bootstrap draws the slots. */
@Component({ selector: "sb-input-otp-slot", template: "" })
export class SbInputOTPSlot {
  readonly index = input.required({ transform: numberAttribute });
  readonly ariaInvalid = input(false, { alias: "aria-invalid", transform: booleanAttribute });
}

/** Joined slots. Layout only: Bootstrap draws the slots. */
@Component({ selector: "sb-input-otp-group", template: "" })
export class SbInputOTPGroup {
  readonly slots = contentChildren(SbInputOTPSlot);
}

/** The minus icon between groups. Layout only: Bootstrap draws a separator between every two groups. */
@Component({ selector: "sb-input-otp-separator", template: "" })
export class SbInputOTPSeparator {}

/**
 * <sb-input-otp inputId="otp" name="otp" [maxLength]="6" [(value)]="code">
 *   <sb-input-otp-group>
 *     <sb-input-otp-slot index="0" /> <sb-input-otp-slot index="1" /> <sb-input-otp-slot index="2" />
 *   </sb-input-otp-group>
 *   <sb-input-otp-separator />
 *   <sb-input-otp-group>…</sb-input-otp-group>
 * </sb-input-otp>
 * One real <input> (forms, password managers and SMS autofill work as usual). Bootstrap's OtpInput
 * plugin draws the slots over it; the groups only describe the layout (data-bs-groups).
 */
@Component({
  selector: "sb-input-otp",
  host: {
    class: "otp",
    "data-slot": "input-otp",
    "data-bs-otp": "",
    "[class.otp-sm]": "size() === 'sm'",
    "[class.otp-lg]": "size() === 'lg'",
    "[attr.data-bs-groups]": "groups()",
    "[attr.data-bs-type]": "pattern() ? types[pattern()!] : null",
    "[attr.data-bs-mask]": "mask() ? 'true' : null",
    // aria-label belongs to the inner <input>, not the host.
    "[attr.aria-label]": "null",
  },
  template: `<input
    type="text"
    class="otp-input"
    autocomplete="one-time-code"
    [attr.id]="inputId()"
    [attr.name]="name()"
    [attr.aria-label]="ariaLabel()"
    [attr.aria-invalid]="isInvalid() || null"
    [attr.maxlength]="maxLength()"
    [required]="required()"
    [disabled]="disabled()"
    [value]="value()"
  />`,
})
export class SbInputOTP {
  readonly maxLength = input.required({ transform: numberAttribute });
  readonly value = model<string>("");
  /** Allowed characters: REGEXP_ONLY_DIGITS (default), REGEXP_ONLY_CHARS or REGEXP_ONLY_DIGITS_AND_CHARS. */
  readonly pattern = input<InputOTPPattern>();
  /** Show • instead of the characters. */
  readonly mask = input(false, { transform: booleanAttribute });
  readonly size = input<"sm" | "default" | "lg">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** id for the inner <input>, so <label for> can point at it. */
  readonly inputId = input<string>();
  readonly name = input<string>();
  readonly ariaLabel = input<string>(undefined, { alias: "aria-label" });
  readonly complete = output<string>();

  protected readonly types = types;
  protected readonly groupList = contentChildren(SbInputOTPGroup);
  protected readonly groups = computed(() => {
    const sizes = this.groupList().map((group) => group.slots().length);
    return sizes.length > 1 ? JSON.stringify(sizes) : null;
  });
  protected readonly isInvalid = computed(
    () => this.invalid() || this.groupList().some((group) => group.slots().some((slot) => slot.ariaInvalid())),
  );

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    let instance: OtpInput | undefined;
    let typed: string | undefined;
    let destroyed = false;
    const onInput = (event: Event) => {
      typed = (event as Event & { value: string }).value;
      this.value.set(typed);
    };
    const onComplete = (event: Event) => this.complete.emit((event as Event & { value: string }).value);
    el.addEventListener("input.bs.otpInput", onInput);
    el.addEventListener("complete.bs.otpInput", onComplete);

    // Bootstrap's JS is ESM and reads `document`, so it loads in the browser after the first render.
    afterNextRender(async () => {
      const { OtpInput } = await import("bootstrap");
      if (!destroyed) instance = OtpInput.getOrCreateInstance(el);
    });
    // [(value)]: hand outside changes to the plugin, which filters them and redraws the slots.
    effect(() => {
      const value = this.value();
      if (value !== typed) instance?.setValue(value);
    });
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      el.removeEventListener("input.bs.otpInput", onInput);
      el.removeEventListener("complete.bs.otpInput", onComplete);
      instance?.dispose();
    });
  }
}

export const SbInputOTPImports = [SbInputOTP, SbInputOTPGroup, SbInputOTPSlot, SbInputOTPSeparator] as const;
