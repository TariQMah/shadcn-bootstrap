import { Component, Directive, booleanAttribute, inject, input, model } from "@angular/core";
import { SbDialog, SbDialogTrigger } from "./dialog";

/**
 * shadcn's Command on custom .command classes. Bootstrap's Combobox is a form select,
 * not a palette. No cmdk and no filtering: the list is static; the app filters.
 * No listbox/option roles either: items are plain buttons (Tab moves between them),
 * since a listbox would promise arrow-key focus the component doesn't implement.
 *
 * <sb-dialog>
 *   <button sbButton variant="outline" sbDialogTrigger>Open</button>
 *   <dialog sbCommandDialog>
 *     <sb-command-input placeholder="Type a command or search..." />
 *     <sb-command-list>
 *       <sb-command-group heading="Suggestions">
 *         <button type="button" sbCommandItem>Calendar</button>
 *       </sb-command-group>
 *     </sb-command-list>
 *   </dialog>
 * </sb-dialog>
 *
 * Or standalone: <sb-command>…</sb-command>
 */
@Component({
  selector: "sb-command",
  host: { class: "command", "data-slot": "command" },
  template: "<ng-content />",
})
export class SbCommand {}

@Component({
  selector: "dialog[sbCommandDialog]",
  host: {
    class: "dialog command-dialog",
    "data-slot": "command-dialog",
    "[attr.id]": "dialog?.id()",
    "[attr.aria-labelledby]": "dialog ? dialog.id() + '-title' : null",
    "[attr.aria-describedby]": "dialog ? dialog.id() + '-description' : null",
  },
  template: `
    <div class="dialog-header visually-hidden" data-slot="dialog-header">
      <h2 class="dialog-title" data-slot="dialog-title" [attr.id]="dialog ? dialog.id() + '-title' : null">{{ title() }}</h2>
      <p class="dialog-description" data-slot="dialog-description" [attr.id]="dialog ? dialog.id() + '-description' : null">{{ description() }}</p>
    </div>
    <div data-slot="command" class="command">
      <ng-content />
    </div>
    @if (showCloseButton()) {
      <button type="button" data-slot="dialog-close" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
    }
  `,
})
export class SbCommandDialog {
  protected readonly dialog = inject(SbDialog, { optional: true });
  readonly title = input("Command Palette");
  readonly description = input("Search for a command to run...");
  readonly showCloseButton = input(true, { transform: booleanAttribute });
}

/**
 * The search field: <sb-command-input placeholder="Type a command or search..." />.
 * Without an ariaLabel, the placeholder labels it.
 */
@Component({
  selector: "sb-command-input",
  host: { "data-slot": "command-input-wrapper", class: "command-input-wrapper" },
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <input
      type="text"
      data-slot="command-input"
      class="command-input"
      [attr.id]="id() || null"
      [attr.name]="name() || null"
      [attr.placeholder]="placeholder()"
      [attr.aria-label]="ariaLabel() ?? placeholder()"
      [attr.aria-invalid]="ariaInvalid() || null"
      [attr.autocomplete]="autocomplete()"
      [disabled]="disabled()"
      [value]="value()"
      (input)="onInput($event)"
    />
  `,
})
export class SbCommandInput {
  readonly id = input<string>();
  readonly name = input<string>();
  readonly placeholder = input<string>();
  readonly ariaLabel = input<string>();
  readonly ariaInvalid = input(false, { transform: booleanAttribute });
  readonly autocomplete = input("off");
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model("");

  protected onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
}

@Component({
  selector: "sb-command-list",
  host: { class: "command-list", "data-slot": "command-list" },
  template: "<ng-content />",
})
export class SbCommandList {}

@Component({
  selector: "sb-command-empty",
  host: { class: "command-empty", "data-slot": "command-empty" },
  template: "<ng-content />",
})
export class SbCommandEmpty {}

let groupHeadingId = 0;

@Component({
  selector: "sb-command-group",
  host: {
    class: "command-group",
    role: "group",
    "data-slot": "command-group",
    "[attr.aria-labelledby]": "heading() != null ? headingId : null",
  },
  template: `
    @if (heading() != null) {
      <div data-slot="command-group-heading" class="command-group-heading" [attr.id]="headingId">{{ heading() }}</div>
    }
    <ng-content />
  `,
})
export class SbCommandGroup {
  readonly heading = input<string | undefined>(undefined);
  protected readonly headingId = `sb-command-group-${groupHeadingId++}`;
}

/** <button type="button" sbCommandItem>…</button> */
@Directive({
  selector: "button[sbCommandItem]",
  host: { class: "command-item", "data-slot": "command-item" },
})
export class SbCommandItem {}

/** <span sbCommandShortcut>⌘K</span> */
@Directive({
  selector: "span[sbCommandShortcut]",
  host: { class: "command-shortcut", "data-slot": "command-shortcut" },
})
export class SbCommandShortcut {}

/** <hr sbCommandSeparator> */
@Directive({
  selector: "hr[sbCommandSeparator]",
  host: { class: "command-separator", "data-slot": "command-separator" },
})
export class SbCommandSeparator {}

export const SbCommandImports = [
  SbCommand,
  SbCommandDialog,
  SbCommandInput,
  SbCommandList,
  SbCommandEmpty,
  SbCommandGroup,
  SbCommandItem,
  SbCommandShortcut,
  SbCommandSeparator,
  // Dialog pieces callers need for the palette trigger.
  SbDialog,
  SbDialogTrigger,
] as const;
