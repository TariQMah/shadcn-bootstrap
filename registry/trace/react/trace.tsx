"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

// Trace is presentational only. Mapping AI SDK / tool / reasoning parts onto
// status, title and description is the app's responsibility; nothing here runs
// an agent or streams tokens.

const statuses = {
  running: "trace-line-running",
  error: "trace-line-error",
  pending: "trace-line-pending",
} as const;

export type TraceLineStatus = keyof typeof statuses;

// Color and motion alone don't reach screen readers, so the status is also read out.
const statusLabels: Record<TraceLineStatus, string> = { running: "Running", error: "Failed", pending: "Pending" };

function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="trace" className={cn("trace", className)} {...props} />;
}

type TraceLineProps = React.ComponentProps<"span"> & {
  status?: TraceLineStatus;
};

function TraceLine({ className, status, children, ...props }: TraceLineProps) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn("trace-line", status && statuses[status], className)}
      {...props}
    >
      {status && <span className="visually-hidden">{statusLabels[status]}</span>}
      {children}
    </span>
  );
}

function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="trace-icon" aria-hidden="true" className={cn("trace-icon", className)} {...props} />
  );
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-title" className={cn("trace-title", className)} {...props} />;
}

function TraceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-description" className={cn("trace-description", className)} {...props} />;
}

function TraceCollapsible({ className, ...props }: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      data-slot="trace-collapsible"
      className={cn("trace-collapsible", className)}
      {...props}
    />
  );
}

function TraceCollapsibleTrigger({
  className,
  children,
  asChild = false,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  const chevron = (
    <TraceIcon className="collapsible-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </TraceIcon>
  );
  // asChild: the trigger behavior goes on the single child element, and the chevron goes inside it.
  const isChild = asChild && React.isValidElement<{ children?: React.ReactNode }>(children);
  const content = isChild ? (
    React.cloneElement(children, undefined, <>{children.props.children}{chevron}</>)
  ) : (
    <>
      {children}
      {chevron}
    </>
  );
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn("trace-collapsible-trigger", className)}
      asChild={isChild}
      {...props}
    >
      {content}
    </CollapsibleTrigger>
  );
}

function TraceCollapsibleContent({
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="trace-collapsible-content"
      className={cn("trace-collapsible-content", className)}
      {...props}
    />
  );
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
};
