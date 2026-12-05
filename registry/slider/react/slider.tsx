"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SliderProps = Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "min" | "max" | "step"> & {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  /** Called with the new value as the thumb moves. */
  onValueChange?: (value: number) => void;
};

/** A single-thumb slider on a native range input. */
function Slider({
  className,
  style,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  onChange,
  ...props
}: SliderProps) {
  const [inner, setInner] = React.useState(defaultValue ?? min);
  const current = value ?? inner;
  const fill = max > min ? (current - min) / (max - min) : 0;

  return (
    <div
      data-slot="slider"
      className={cn("form-range", className)}
      style={{ "--bs-range-fill": fill, ...style } as React.CSSProperties}
    >
      <input
        type="range"
        className="form-range-input"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(event) => {
          onChange?.(event);
          const next = event.target.valueAsNumber;
          if (value === undefined) setInner(next);
          onValueChange?.(next);
        }}
        {...props}
      />
    </div>
  );
}

export { Slider };
