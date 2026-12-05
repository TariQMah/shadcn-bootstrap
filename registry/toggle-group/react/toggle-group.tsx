"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { toggleVariants, type ToggleSize, type ToggleVariant } from "@/components/ui/toggle";

type Single = { type: "single"; value?: string; defaultValue?: string; onValueChange?: (value: string) => void };
type Multiple = { type: "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void };

type ToggleGroupContextValue = (Single | Multiple) & {
  name: string;
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
};

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

type ToggleGroupProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> &
  (Single | Multiple) & {
    name?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
    disabled?: boolean;
    /** Gap between items in 0.25rem steps. 0 joins them into one control. */
    spacing?: number;
  };

/** Items are radios (type="single") or checkboxes (type="multiple"), so the group works in forms. */
function ToggleGroup({ className, style, name, type, value, defaultValue, onValueChange, variant, size, disabled, spacing = 2, ...props }: ToggleGroupProps) {
  const id = React.useId();
  const ctx = { name: name ?? id, type, value, defaultValue, onValueChange, variant, size, disabled } as ToggleGroupContextValue;
  const gap = spacing !== 0 && spacing !== 2 ? ({ "--sb-toggle-group-spacing": spacing } as React.CSSProperties) : undefined;
  return (
    <ToggleGroupContext value={ctx}>
      <div
        data-slot="toggle-group"
        data-spacing={spacing}
        role={type === "single" ? "radiogroup" : "group"}
        className={cn(spacing === 0 && "btn-group", "toggle-group", className)}
        style={{ ...gap, ...style }}
        {...props}
      />
    </ToggleGroupContext>
  );
}

type ToggleGroupItemProps = Omit<React.ComponentProps<"label">, "onChange"> & {
  value: string;
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
  /** Accessible name for icon-only items. */
  "aria-label"?: string;
};

function ToggleGroupItem({ className, value, variant, size, disabled, children, "aria-label": ariaLabel, ...props }: ToggleGroupItemProps) {
  const group = React.useContext(ToggleGroupContext);
  const single = group?.type !== "multiple";
  const isOn = (v: string | string[] | undefined) => (Array.isArray(v) ? v.includes(value) : v === value);
  const state = group?.value !== undefined ? { checked: isOn(group.value) } : { defaultChecked: isOn(group?.defaultValue) };

  return (
    <label
      data-slot="toggle-group-item"
      className={cn(toggleVariants({ variant: variant ?? group?.variant, size: size ?? group?.size }), "btn-check", className)}
      {...props}
    >
      <input
        type={single ? "radio" : "checkbox"}
        name={group?.name}
        value={value}
        aria-label={ariaLabel}
        disabled={disabled ?? group?.disabled}
        {...state}
        onChange={(event) => {
          if (!group?.onValueChange) return;
          if (group.type === "multiple") {
            const form = event.target.closest("[data-slot=toggle-group]");
            const checked = [...(form?.querySelectorAll<HTMLInputElement>("input:checked") ?? [])].map((i) => i.value);
            group.onValueChange(checked);
          } else if (event.target.checked) {
            group.onValueChange(value);
          }
        }}
      />
      {children}
    </label>
  );
}

export { ToggleGroup, ToggleGroupItem };
