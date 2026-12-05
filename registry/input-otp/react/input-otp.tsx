"use client";

import * as React from "react";
import type { OtpInput } from "bootstrap";
import { cn } from "@/lib/utils";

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

type InputOTPPattern = keyof typeof types;

type InputOTPProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "pattern" | "maxLength" | "size" | "type" | "children"
> & {
  maxLength: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  /** Allowed characters: REGEXP_ONLY_DIGITS (default), REGEXP_ONLY_CHARS or REGEXP_ONLY_DIGITS_AND_CHARS. */
  pattern?: InputOTPPattern;
  /** Show • instead of the characters. */
  mask?: boolean;
  size?: "sm" | "default" | "lg";
  containerClassName?: string;
  /** <InputOTPGroup>s of <InputOTPSlot>s, with <InputOTPSeparator>s between them. */
  children?: React.ReactNode;
};

type BootstrapOtpEvent = Event & { value: string };

/** The children as a flat list, with Fragments unwrapped. */
function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === React.Fragment
      ? flatten(child.props.children)
      : [child],
  );
}

/** Reads the slot layout from the children: one group size per <InputOTPGroup>. */
function layoutOf(children: React.ReactNode) {
  const groups: number[] = [];
  let invalid = false;
  for (const child of flatten(children)) {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child) || child.type !== InputOTPGroup) continue;
    let slots = 0;
    for (const slot of flatten(child.props.children)) {
      if (!React.isValidElement<{ "aria-invalid"?: unknown }>(slot) || slot.type !== InputOTPSlot) continue;
      slots++;
      if (slot.props["aria-invalid"] && slot.props["aria-invalid"] !== "false") invalid = true;
    }
    groups.push(slots);
  }
  return { groups, invalid };
}

/**
 * One real <input> (forms, password managers and SMS autofill work as usual). Bootstrap's OtpInput
 * plugin draws the slots over it, so InputOTPGroup / InputOTPSlot / InputOTPSeparator only describe
 * the layout: InputOTP turns them into data-bs-groups.
 */
function InputOTP({
  className,
  containerClassName,
  maxLength,
  value,
  defaultValue,
  onChange,
  onComplete,
  pattern,
  mask,
  size = "default",
  children,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: InputOTPProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const instance = React.useRef<OtpInput | null>(null);
  const handlers = React.useRef({ onChange, onComplete });
  handlers.current = { onChange, onComplete };
  const latest = React.useRef(value);
  latest.current = value;
  const { groups, invalid } = layoutOf(children);

  // Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let canceled = false;
    const onInput = (event: Event) => handlers.current.onChange?.((event as BootstrapOtpEvent).value);
    const onDone = (event: Event) => handlers.current.onComplete?.((event as BootstrapOtpEvent).value);
    el.addEventListener("input.bs.otpInput", onInput);
    el.addEventListener("complete.bs.otpInput", onDone);
    import("bootstrap").then(({ OtpInput }) => {
      if (canceled) return;
      instance.current = OtpInput.getOrCreateInstance(el);
      // A controlled value that changed while Bootstrap was loading.
      const current = latest.current;
      if (current !== undefined && instance.current.getValue() !== current) instance.current.setValue(current);
    });
    return () => {
      canceled = true;
      el.removeEventListener("input.bs.otpInput", onInput);
      el.removeEventListener("complete.bs.otpInput", onDone);
      instance.current?.dispose();
      instance.current = null;
    };
  }, []);

  // Controlled value: hand it to the plugin, which filters it and redraws the slots.
  React.useEffect(() => {
    if (value !== undefined && instance.current && instance.current.getValue() !== value) {
      instance.current.setValue(value);
    }
  }, [value]);

  return (
    <div
      ref={root}
      data-slot="input-otp"
      data-bs-otp=""
      data-bs-groups={groups.length > 1 ? JSON.stringify(groups) : undefined}
      data-bs-type={pattern ? types[pattern] : undefined}
      data-bs-mask={mask ? "true" : undefined}
      className={cn("otp", size !== "default" && `otp-${size}`, containerClassName)}
    >
      <input
        ref={ref}
        type="text"
        className={cn("otp-input", className)}
        maxLength={maxLength}
        autoComplete="one-time-code"
        defaultValue={value ?? defaultValue}
        aria-invalid={ariaInvalid ?? (invalid || undefined)}
        {...props}
      />
    </div>
  );
}

/** Joined slots. Layout only: Bootstrap draws the slots. */
function InputOTPGroup(_props: { children?: React.ReactNode; className?: string }) {
  return null;
}

/** One character cell. Layout only: Bootstrap draws the slots. */
function InputOTPSlot(_props: { index: number; className?: string; "aria-invalid"?: boolean | "true" | "false" }) {
  return null;
}

/** The minus icon between groups. Layout only: Bootstrap draws a separator between every two groups. */
function InputOTPSeparator(_props: { className?: string }) {
  return null;
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
