"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const variants = { default: "", outline: "toggle-outline" } as const;
const sizes = { default: "", sm: "btn-sm", lg: "btn-lg" } as const;

export type ToggleVariant = keyof typeof variants;
export type ToggleSize = keyof typeof sizes;

export function toggleVariants({
  variant = "default",
  size = "default",
  className,
}: { variant?: ToggleVariant; size?: ToggleSize; className?: string } = {}) {
  return cn("btn toggle", variants[variant], sizes[size], className);
}

type ToggleProps = React.ComponentProps<"button"> & {
  variant?: ToggleVariant;
  size?: ToggleSize;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

function Toggle({ className, variant, size, pressed, defaultPressed = false, onPressedChange, onClick, ...props }: ToggleProps) {
  const [inner, setInner] = React.useState(defaultPressed);
  const on = pressed ?? inner;
  return (
    <button
      type="button"
      data-slot="toggle"
      aria-pressed={on}
      className={toggleVariants({ variant, size, className })}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (pressed === undefined) setInner(!on);
        onPressedChange?.(!on);
      }}
      {...props}
    />
  );
}

export { Toggle };
