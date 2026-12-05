import { Component, Directive, computed, input } from "@angular/core";
import {
  SbCollapsible,
  SbCollapsibleContent,
  SbCollapsibleTrigger,
} from "./collapsible";

const TRACE_CHEVRON = `<span data-slot="trace-icon" class="trace-icon collapsible-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg></span>`;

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

@Component({
  selector: "sb-trace",
  host: { class: "trace", "data-slot": "trace" },
  template: "<ng-content />",
})
export class SbTrace {}

/** <sb-trace-line status="running"> or <span sbTraceLine status="running"> */
@Component({
  selector: "sb-trace-line, span[sbTraceLine]",
  host: {
    "data-slot": "trace-line",
    "[attr.data-status]": "status() || null",
    "[class]": "classes()",
  },
  template: `@if (label(); as label) {<span class="visually-hidden">{{ label }}</span>}<ng-content />`,
})
export class SbTraceLine {
  readonly status = input<TraceLineStatus | undefined>(undefined);
  protected readonly label = computed(() => {
    const status = this.status();
    return status ? statusLabels[status] : null;
  });
  protected readonly classes = computed(() =>
    ["trace-line", this.status() ? statuses[this.status()!] : ""].filter(Boolean).join(" "),
  );
}

/** <sb-trace-icon> decorative; always aria-hidden */
@Component({
  selector: "sb-trace-icon, span[sbTraceIcon]",
  host: { class: "trace-icon", "data-slot": "trace-icon", "aria-hidden": "true" },
  template: "<ng-content />",
})
export class SbTraceIcon {}

@Component({
  selector: "sb-trace-title, span[sbTraceTitle]",
  host: { class: "trace-title", "data-slot": "trace-title" },
  template: "<ng-content />",
})
export class SbTraceTitle {}

@Component({
  selector: "sb-trace-description, span[sbTraceDescription]",
  host: { class: "trace-description", "data-slot": "trace-description" },
  template: "<ng-content />",
})
export class SbTraceDescription {}

/**
 * <div sbTraceCollapsible [(open)]="open">
 *   <button sbTraceCollapsibleTrigger>
 *     <sb-trace-line>…</sb-trace-line>
 *   </button>
 *   <div sbTraceCollapsibleContent>…</div>
 * </div>
 * Composes Collapsible (Bootstrap Collapse). The trigger appends the same
 * .trace-icon.collapsible-icon chevron as React and Vue.
 */
@Directive({
  selector: "[sbTraceCollapsible]",
  hostDirectives: [
    { directive: SbCollapsible, inputs: ["open", "disabled"], outputs: ["openChange"] },
  ],
  host: { class: "trace-collapsible", "data-slot": "trace-collapsible" },
})
export class SbTraceCollapsible {}

// SbCollapsibleTrigger sets type="button" unless a `type` is given.
@Component({
  selector: "button[sbTraceCollapsibleTrigger]",
  hostDirectives: [{ directive: SbCollapsibleTrigger, inputs: ["type"] }],
  host: { class: "trace-collapsible-trigger", "data-slot": "trace-collapsible-trigger" },
  template: `<ng-content />${TRACE_CHEVRON}`,
})
export class SbTraceCollapsibleTrigger {}

@Directive({
  selector: "[sbTraceCollapsibleContent]",
  hostDirectives: [{ directive: SbCollapsibleContent }],
  host: { class: "trace-collapsible-content", "data-slot": "trace-collapsible-content" },
})
export class SbTraceCollapsibleContent {}

export const SbTraceImports = [
  SbTrace,
  SbTraceLine,
  SbTraceIcon,
  SbTraceTitle,
  SbTraceDescription,
  SbTraceCollapsible,
  SbTraceCollapsibleTrigger,
  SbTraceCollapsibleContent,
] as const;
