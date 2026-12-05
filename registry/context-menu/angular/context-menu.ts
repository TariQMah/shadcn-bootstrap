import { Component, Directive, booleanAttribute, inject, input, model } from "@angular/core";

// sb-context-menu renders a hidden 0x0 toggle (.context-menu-anchor). On right click
// (or long press), sbContextMenuTrigger moves it to the pointer and clicks it, so
// Bootstrap's menu.js opens, positions and drives dropdown-menu's .menu there.
//
// <sb-context-menu>
//   <div sbContextMenuTrigger>Right click here</div>
//   <sb-context-menu-content style="width: 13rem">
//     <button type="button" sbContextMenuItem inset>Back <sb-context-menu-shortcut>⌘[</sb-context-menu-shortcut></button>
//   </sb-context-menu-content>
// </sb-context-menu>

/** Move the context menu's anchor to the pointer and open (or reopen) the menu there. */
export function openContextMenu(trigger: Element, x: number, y: number) {
  const anchor = trigger.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .context-menu-anchor");
  if (!anchor) return false;
  anchor.style.left = "0px";
  anchor.style.top = "0px";
  const origin = anchor.getBoundingClientRect(); // corrects for transformed ancestors
  anchor.style.left = `${x - origin.left}px`;
  anchor.style.top = `${y - origin.top}px`;
  if (anchor.getAttribute("aria-expanded") === "true") anchor.click(); // close, then reopen at the new point
  anchor.click();
  return true;
}

@Component({
  selector: "sb-context-menu",
  host: { class: "context-menu", "data-slot": "context-menu" },
  template: `<button type="button" class="context-menu-anchor" data-bs-toggle="menu" aria-haspopup="menu" aria-expanded="false" aria-label="Open context menu" tabindex="-1"></button><ng-content />`,
})
export class SbContextMenu {}

/** The right-click (or long-press) area, inside sb-context-menu. */
@Directive({
  selector: "[sbContextMenuTrigger]",
  host: {
    class: "context-menu-trigger",
    "data-slot": "context-menu-trigger",
    "[attr.data-disabled]": "disabled() || null",
    "(contextmenu)": "open($event)",
  },
})
export class SbContextMenuTrigger {
  readonly disabled = input(false, { transform: booleanAttribute });

  protected open(event: MouseEvent) {
    if (this.disabled() || event.defaultPrevented) return;
    if (openContextMenu(event.currentTarget as Element, event.clientX, event.clientY)) event.preventDefault();
  }
}

@Component({ selector: "sb-context-menu-content", host: { class: "menu", role: "menu", "data-slot": "context-menu-content" }, template: "<ng-content />" })
export class SbContextMenuContent {}

@Component({
  selector: "sb-context-menu-label",
  host: { class: "menu-header", "data-slot": "context-menu-label", "[class.menu-item-inset]": "inset()", "[attr.data-inset]": "inset() || null" },
  template: "<ng-content />",
})
export class SbContextMenuLabel {
  readonly inset = input(false, { transform: booleanAttribute });
}

/** <button type="button" sbContextMenuItem variant="destructive" inset>, or on an <a> for a link item. */
@Directive({
  selector: "button[sbContextMenuItem], a[sbContextMenuItem]",
  host: {
    class: "menu-item",
    role: "menuitem",
    "data-slot": "context-menu-item",
    "[class.menu-item-inset]": "inset()",
    "[class.theme-danger]": "variant() === 'destructive'",
    "[attr.data-inset]": "inset() || null",
    "[attr.data-variant]": "variant()",
  },
})
export class SbContextMenuItem {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly variant = input<"default" | "destructive">("default");
}

/** <button type="button" sbContextMenuCheckboxItem [(checked)]="showStatusBar">Status Bar</button> */
@Component({
  selector: "button[sbContextMenuCheckboxItem]",
  host: {
    class: "menu-item",
    role: "menuitemcheckbox",
    "data-slot": "context-menu-checkbox-item",
    "[attr.type]": "type()",
    "[attr.aria-checked]": "checked()",
    "(click)": "checked.set(!checked())",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span><ng-content />`,
})
export class SbContextMenuCheckboxItem {
  readonly type = input("button");
  readonly checked = model(false);
}

/**
 * <ng-container sbContextMenuRadioGroup [(value)]="position"> … radio items … </ng-container>
 * Use it on <ng-container>: Bootstrap's keyboard navigation needs the items directly in the menu.
 */
@Directive({ selector: "[sbContextMenuRadioGroup]" })
export class SbContextMenuRadioGroup {
  readonly value = model<string | undefined>(undefined);
}

/** <button type="button" sbContextMenuRadioItem value="top">Top</button> inside a sbContextMenuRadioGroup. */
@Component({
  selector: "button[sbContextMenuRadioItem]",
  host: {
    class: "menu-item",
    role: "menuitemradio",
    "data-slot": "context-menu-radio-item",
    "[attr.type]": "type()",
    "[attr.value]": "value()",
    "[attr.aria-checked]": "group?.value() === value()",
    "(click)": "select()",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg></span><ng-content />`,
})
export class SbContextMenuRadioItem {
  readonly type = input("button");
  readonly value = input.required<string>();
  protected readonly group = inject(SbContextMenuRadioGroup, { optional: true });

  protected select() {
    this.group?.value.set(this.value());
  }
}

@Component({ selector: "sb-context-menu-shortcut", host: { class: "menu-shortcut", "data-slot": "context-menu-shortcut" }, template: "<ng-content />" })
export class SbContextMenuShortcut {}

@Directive({ selector: "hr[sbContextMenuSeparator]", host: { class: "menu-divider", "data-slot": "context-menu-separator" } })
export class SbContextMenuSeparator {}

@Component({ selector: "sb-context-menu-sub", host: { class: "submenu", "data-slot": "context-menu-sub" }, template: "<ng-content />" })
export class SbContextMenuSub {}

/** First child of sb-context-menu-sub. Bootstrap adds aria-haspopup / aria-expanded and draws the chevron. */
@Directive({
  selector: "button[sbContextMenuSubTrigger]",
  host: {
    class: "menu-item",
    role: "menuitem",
    "data-slot": "context-menu-sub-trigger",
    "[class.menu-item-inset]": "inset()",
    "[attr.data-inset]": "inset() || null",
  },
})
export class SbContextMenuSubTrigger {
  readonly inset = input(false, { transform: booleanAttribute });
}

@Component({ selector: "sb-context-menu-sub-content", host: { class: "menu", role: "menu", "data-slot": "context-menu-sub-content" }, template: "<ng-content />" })
export class SbContextMenuSubContent {}

export const SbContextMenuImports = [
  SbContextMenu,
  SbContextMenuTrigger,
  SbContextMenuContent,
  SbContextMenuLabel,
  SbContextMenuItem,
  SbContextMenuCheckboxItem,
  SbContextMenuRadioGroup,
  SbContextMenuRadioItem,
  SbContextMenuShortcut,
  SbContextMenuSeparator,
  SbContextMenuSub,
  SbContextMenuSubTrigger,
  SbContextMenuSubContent,
] as const;
