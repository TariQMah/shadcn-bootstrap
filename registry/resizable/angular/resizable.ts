import { Component, booleanAttribute, computed, inject, input } from "@angular/core";

/**
 * Resizable panel group. Layout and styling only: set `--bs-resizable-panel-size` on
 * each panel. Drag behavior is a later small ESM helper; this port does not use
 * react-resizable-panels. shadcn's `orientation` prop is `direction` here.
 *
 * <sb-resizable-panel-group direction="horizontal">
 */
@Component({
  selector: "sb-resizable-panel-group",
  host: {
    class: "resizable-panel-group",
    "data-slot": "resizable-panel-group",
    "[attr.data-direction]": "direction()",
  },
  template: "<ng-content />",
})
export class SbResizablePanelGroup {
  readonly direction = input<"horizontal" | "vertical">("horizontal");
}

/** <sb-resizable-panel style="--bs-resizable-panel-size: 50%"> */
@Component({
  selector: "sb-resizable-panel",
  host: { class: "resizable-panel", "data-slot": "resizable-panel" },
  template: "<ng-content />",
})
export class SbResizablePanel {}

/**
 * Window splitter. `orientation` is the separator's aria-orientation; it defaults from the
 * group (vertical bar for a horizontal group, horizontal bar for a vertical group).
 * Not focusable yet: a focusable separator needs aria-value* and arrow-key resizing, which
 * arrive with the drag helper.
 * <sb-resizable-handle [withHandle]="true" />
 */
@Component({
  selector: "sb-resizable-handle",
  host: {
    class: "resizable-handle",
    "data-slot": "resizable-handle",
    role: "separator",
    "[attr.aria-orientation]": "ariaOrientation()",
  },
  template: `
    @if (withHandle()) {
      <div class="resizable-handle-grip" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="12" r="1" />
          <circle cx="9" cy="5" r="1" />
          <circle cx="9" cy="19" r="1" />
          <circle cx="15" cy="12" r="1" />
          <circle cx="15" cy="5" r="1" />
          <circle cx="15" cy="19" r="1" />
        </svg>
      </div>
    }
  `,
})
export class SbResizableHandle {
  readonly withHandle = input(false, { transform: booleanAttribute });
  readonly orientation = input<"horizontal" | "vertical">();
  private readonly group = inject(SbResizablePanelGroup, { optional: true });
  protected readonly ariaOrientation = computed(
    () => this.orientation() ?? (this.group?.direction() === "vertical" ? "horizontal" : "vertical"),
  );
}

export const SbResizableImports = [SbResizablePanelGroup, SbResizablePanel, SbResizableHandle] as const;
