import { Component, Directive, ElementRef, booleanAttribute, inject, input, model } from "@angular/core";

// Each sb-menubar-menu is a Bootstrap menu (data-bs-toggle="menu"): click a trigger to
// open it; arrow keys, Escape and sub-menus come from Bootstrap's menu.js. The parts
// below render the same classes as dropdown-menu's, whose CSS styles them.
//
// The bar is a row of menu buttons, not an ARIA menubar: Tab moves between the
// triggers, and arrow keys work inside an open menu. No role="menubar", which
// would promise arrow-key focus between triggers.
//
// <sb-menubar>
//   <sb-menubar-menu>
//     <button type="button" sbMenubarTrigger>File</button>
//     <sb-menubar-content>
//       <button type="button" sbMenubarItem>New Tab <sb-menubar-shortcut>⌘T</sb-menubar-shortcut></button>
//     </sb-menubar-content>
//   </sb-menubar-menu>
// </sb-menubar>

@Component({ selector: "sb-menubar", host: { class: "menubar", "data-slot": "menubar" }, template: "<ng-content />" })
export class SbMenubar {}

@Component({ selector: "sb-menubar-menu", host: { class: "menubar-menu", "data-slot": "menubar-menu" }, template: "<ng-content />" })
export class SbMenubarMenu {}

/** Opens 8px below, 4px towards the start (shadcn's sideOffset / alignOffset). */
@Directive({
  selector: "button[sbMenubarTrigger]",
  host: {
    class: "menubar-trigger",
    "data-slot": "menubar-trigger",
    "data-bs-toggle": "menu",
    "data-bs-offset": "-4,8",
    "aria-haspopup": "menu",
    "aria-expanded": "false",
  },
})
export class SbMenubarTrigger {}

@Component({ selector: "sb-menubar-content", host: { class: "menu", role: "menu", "data-slot": "menubar-content" }, template: "<ng-content />" })
export class SbMenubarContent {}

@Component({
  selector: "sb-menubar-label",
  host: { class: "menu-header", "data-slot": "menubar-label", "[class.menu-item-inset]": "inset()", "[attr.data-inset]": "inset() || null" },
  template: "<ng-content />",
})
export class SbMenubarLabel {
  readonly inset = input(false, { transform: booleanAttribute });
}

/**
 * <button type="button" sbMenubarItem variant="destructive" inset>, or on an <a> for a link item.
 * `disabled` works on both: a link can't be :disabled, so it gets .disabled + aria-disabled, which
 * style it and make Bootstrap's keyboard navigation skip it.
 */
@Directive({
  selector: "button[sbMenubarItem], a[sbMenubarItem]",
  host: {
    class: "menu-item",
    role: "menuitem",
    "data-slot": "menubar-item",
    "[class.menu-item-inset]": "inset()",
    "[class.theme-danger]": "variant() === 'destructive'",
    "[class.disabled]": "isLink && disabled()",
    "[attr.data-inset]": "inset() || null",
    "[attr.data-variant]": "variant()",
    "[attr.disabled]": "!isLink && disabled() ? '' : null",
    "[attr.aria-disabled]": "isLink && disabled() ? 'true' : null",
  },
})
export class SbMenubarItem {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly variant = input<"default" | "destructive">("default");
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly isLink = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === "A";
}

/** <button type="button" sbMenubarCheckboxItem [(checked)]="showStatusBar">Status Bar</button> */
@Component({
  selector: "button[sbMenubarCheckboxItem]",
  host: {
    class: "menu-item",
    role: "menuitemcheckbox",
    "data-slot": "menubar-checkbox-item",
    "[attr.type]": "type()",
    "[attr.aria-checked]": "checked()",
    "(click)": "checked.set(!checked())",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span><ng-content />`,
})
export class SbMenubarCheckboxItem {
  readonly type = input("button");
  readonly checked = model(false);
}

/**
 * <ng-container sbMenubarRadioGroup [(value)]="position"> … radio items … </ng-container>
 * Use it on <ng-container>: Bootstrap's keyboard navigation needs the items directly in the menu.
 */
@Directive({ selector: "[sbMenubarRadioGroup]" })
export class SbMenubarRadioGroup {
  readonly value = model<string | undefined>(undefined);
}

/** <button type="button" sbMenubarRadioItem value="top">Top</button> inside a sbMenubarRadioGroup. */
@Component({
  selector: "button[sbMenubarRadioItem]",
  host: {
    class: "menu-item",
    role: "menuitemradio",
    "data-slot": "menubar-radio-item",
    "[attr.type]": "type()",
    "[attr.value]": "value()",
    "[attr.aria-checked]": "group?.value() === value()",
    "(click)": "select()",
  },
  template: `<span class="menu-item-indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg></span><ng-content />`,
})
export class SbMenubarRadioItem {
  readonly type = input("button");
  readonly value = input.required<string>();
  protected readonly group = inject(SbMenubarRadioGroup, { optional: true });

  protected select() {
    this.group?.value.set(this.value());
  }
}

@Component({ selector: "sb-menubar-shortcut", host: { class: "menu-shortcut", "data-slot": "menubar-shortcut" }, template: "<ng-content />" })
export class SbMenubarShortcut {}

@Directive({ selector: "hr[sbMenubarSeparator]", host: { class: "menu-divider", "data-slot": "menubar-separator" } })
export class SbMenubarSeparator {}

@Component({ selector: "sb-menubar-sub", host: { class: "submenu", "data-slot": "menubar-sub" }, template: "<ng-content />" })
export class SbMenubarSub {}

/** First child of sb-menubar-sub. Bootstrap adds aria-haspopup / aria-expanded and draws the chevron. */
@Directive({
  selector: "button[sbMenubarSubTrigger]",
  host: {
    class: "menu-item",
    role: "menuitem",
    "data-slot": "menubar-sub-trigger",
    "[class.menu-item-inset]": "inset()",
    "[attr.data-inset]": "inset() || null",
  },
})
export class SbMenubarSubTrigger {
  readonly inset = input(false, { transform: booleanAttribute });
}

@Component({ selector: "sb-menubar-sub-content", host: { class: "menu", role: "menu", "data-slot": "menubar-sub-content" }, template: "<ng-content />" })
export class SbMenubarSubContent {}

export const SbMenubarImports = [
  SbMenubar,
  SbMenubarMenu,
  SbMenubarTrigger,
  SbMenubarContent,
  SbMenubarLabel,
  SbMenubarItem,
  SbMenubarCheckboxItem,
  SbMenubarRadioGroup,
  SbMenubarRadioItem,
  SbMenubarShortcut,
  SbMenubarSeparator,
  SbMenubarSub,
  SbMenubarSubTrigger,
  SbMenubarSubContent,
] as const;
