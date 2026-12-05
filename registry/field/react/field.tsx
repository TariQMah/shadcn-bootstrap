import * as React from "react";
import { cn } from "@/lib/utils";

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return <fieldset data-slot="field-set" className={cn("field-set", className)} {...props} />;
}

function FieldLegend({ className, variant = "legend", ...props }: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("field-legend", variant === "label" && "field-legend-label", className)}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("field-group", className)} {...props} />;
}

type FieldProps = React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" };

function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn("form-field", orientation === "horizontal" && "form-field-horizontal", className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("form-field-content", className)} {...props} />;
}

function FieldLabel({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="field-label" className={cn("form-label", className)} {...props} />;
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-title" className={cn("field-title", className)} {...props} />;
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("form-text", className)} {...props} />;
}

function FieldSeparator({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="field-separator" role="separator" className={cn("field-separator", className)} {...props}>
      {children && <span>{children}</span>}
    </div>
  );
}

type FieldErrorProps = React.ComponentProps<"div"> & {
  /** Messages to list, e.g. from a form library. Ignored when children are given. */
  errors?: Array<{ message?: string } | undefined>;
};

function FieldError({ className, children, errors, ...props }: FieldErrorProps) {
  const messages = [...new Set((errors ?? []).map((e) => e?.message).filter(Boolean))] as string[];
  const content = children ?? (messages.length === 1 ? messages[0]
    : messages.length > 1 ? <ul>{messages.map((m) => <li key={m}>{m}</li>)}</ul> : null);
  if (!content) return null;
  return (
    <div role="alert" data-slot="field-error" className={cn("field-error", className)} {...props}>
      {content}
    </div>
  );
}

export { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle };
