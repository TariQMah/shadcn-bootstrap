import { cn } from "@/lib/utils";

export { default as Trace } from "./Trace.vue";
export { default as TraceLine } from "./TraceLine.vue";
export { default as TraceIcon } from "./TraceIcon.vue";
export { default as TraceTitle } from "./TraceTitle.vue";
export { default as TraceDescription } from "./TraceDescription.vue";
export { default as TraceCollapsible } from "./TraceCollapsible.vue";
export { default as TraceCollapsibleTrigger } from "./TraceCollapsibleTrigger.vue";
export { default as TraceCollapsibleContent } from "./TraceCollapsibleContent.vue";

const statuses = {
  running: "trace-line-running",
  error: "trace-line-error",
  pending: "trace-line-pending",
} as const;

export type TraceLineStatus = keyof typeof statuses;

export function traceLineVariants({
  status,
  class: className,
}: { status?: TraceLineStatus; class?: string } = {}) {
  return cn("trace-line", status && statuses[status], className);
}
