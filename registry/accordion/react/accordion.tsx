"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Single = {
  type: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accepted for shadcn compatibility: native <details> items can always be closed again. */
  collapsible?: boolean;
};
type Multiple = {
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

type AccordionContextValue = {
  type: "single" | "multiple";
  name: string;
  /** Controlled: follow `value`. Uncontrolled: `defaultValue`, so `open` keeps its first value and React never touches it again. */
  rendered: string | string[] | undefined;
  toggled: (item: string, open: boolean) => void;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{ disabled?: boolean }>({});

type AccordionProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & (Single | Multiple);

const has = (v: string | string[] | undefined, item: string) => (Array.isArray(v) ? v.includes(item) : v === item);

/**
 * Items are native <details>: the browser opens and closes them. type="single" gives every item the
 * same `name`, which makes them exclusive (one open at a time).
 */
function Accordion({ className, type, value, defaultValue, onValueChange, ...rest }: AccordionProps) {
  const { collapsible: _collapsible, ...props } = rest as typeof rest & { collapsible?: boolean };
  const name = React.useId();
  // The open value(s) as the browser shows them, so onValueChange reports the whole value when
  // uncontrolled too, and toggles that fire before the next render (one item closing as another
  // opens) see each other.
  const current = React.useRef<string | string[] | undefined>(value ?? defaultValue);
  if (value !== undefined) current.current = value;

  const toggled = (item: string, open: boolean) => {
    const prev = current.current;
    if (open === has(prev, item)) return;
    let next: string | string[];
    if (type === "multiple") {
      const list = Array.isArray(prev) ? prev.filter((v) => v !== item) : [];
      next = open ? [...list, item] : list;
    } else {
      next = open ? item : "";
    }
    current.current = next;
    (onValueChange as ((value: string | string[]) => void) | undefined)?.(next);
  };

  return (
    <AccordionContext value={{ type, name, rendered: value !== undefined ? value : defaultValue, toggled }}>
      <div data-slot="accordion" className={cn("accordion", className)} {...props} />
    </AccordionContext>
  );
}

type AccordionItemProps = Omit<React.ComponentProps<"details">, "open"> & {
  value: string;
  disabled?: boolean;
};

function AccordionItem({ className, value, disabled, onToggle, ...props }: AccordionItemProps) {
  const ctx = React.useContext(AccordionContext);

  return (
    <AccordionItemContext value={{ disabled }}>
      <details
        data-slot="accordion-item"
        className={cn("accordion-item", className)}
        name={ctx?.type === "single" ? ctx.name : undefined}
        open={has(ctx?.rendered, value)}
        onToggle={(event) => {
          onToggle?.(event);
          ctx?.toggled(value, event.currentTarget.open);
        }}
        {...props}
      />
    </AccordionItemContext>
  );
}

function AccordionTrigger({ className, children, onClick, ...props }: React.ComponentProps<"summary">) {
  const { disabled } = React.useContext(AccordionItemContext);
  return (
    <summary
      data-slot="accordion-trigger"
      className={cn("accordion-header", className)}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={(event) => {
        // A disabled item stays shut: cancel the click (keyboard activation also arrives as one).
        if (disabled) event.preventDefault();
        onClick?.(event);
      }}
      {...props}
    >
      {children}
      <svg
        className="accordion-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
  );
}

function AccordionContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion-content" className={cn("accordion-body", className)} {...props} />;
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
