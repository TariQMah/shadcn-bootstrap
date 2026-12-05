import { Component, Directive, booleanAttribute, input } from "@angular/core";

// Each trigger is a Bootstrap menu toggle (data-bs-toggle="menu"); Bootstrap's menu.js
// opens the panel below it on click and closes it on Escape or an outside click.
//
// <nav sbNavigationMenu aria-label="Main">
//   <ul sbNavigationMenuList>
//     <li sbNavigationMenuItem>
//       <button type="button" sbNavigationMenuTrigger>Components</button>
//       <sb-navigation-menu-content class="md:grid-cols-2" style="width: 600px">
//         <a sbNavigationMenuLink href="/docs/alert-dialog">…</a>
//       </sb-navigation-menu-content>
//     </li>
//     <li sbNavigationMenuItem><a sbNavigationMenuLink class="navigation-menu-trigger" href="/docs">Docs</a></li>
//   </ul>
// </nav>

/**
 * The trigger's look, for a top-level link: <a sbNavigationMenuLink [class]="navigationMenuTriggerStyle()">.
 * Extra classes go in `class`: navigationMenuTriggerStyle({ class: "fw-bold" }).
 */
export function navigationMenuTriggerStyle({ class: className }: { class?: string } = {}) {
  return className ? `navigation-menu-trigger ${className}` : "navigation-menu-trigger";
}

@Directive({ selector: "nav[sbNavigationMenu]", host: { class: "navigation-menu", "data-slot": "navigation-menu" } })
export class SbNavigationMenu {}

@Directive({ selector: "ul[sbNavigationMenuList]", host: { class: "nav navigation-menu-list", "data-slot": "navigation-menu-list" } })
export class SbNavigationMenuList {}

@Directive({ selector: "li[sbNavigationMenuItem]", host: { class: "nav-item navigation-menu-item", "data-slot": "navigation-menu-item" } })
export class SbNavigationMenuItem {}

/** Opens the next sb-navigation-menu-content 6px below; the chevron turns while open. */
@Component({
  selector: "button[sbNavigationMenuTrigger]",
  host: {
    class: "navigation-menu-trigger",
    "data-slot": "navigation-menu-trigger",
    "data-bs-toggle": "menu",
    "data-bs-offset": "0,6",
    "aria-expanded": "false",
  },
  template: `<ng-content /><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>`,
})
export class SbNavigationMenuTrigger {}

/** A grid of links: add grid-cols-* utilities (md:grid-cols-2 …) and a width. */
@Component({
  selector: "sb-navigation-menu-content",
  host: { class: "menu navigation-menu-content", "data-slot": "navigation-menu-content" },
  template: "<ng-content />",
})
export class SbNavigationMenuContent {}

/** `active` marks the current page (highlighted, aria-current="page"). */
@Directive({
  selector: "a[sbNavigationMenuLink]",
  host: {
    class: "navigation-menu-link",
    "data-slot": "navigation-menu-link",
    "[class.active]": "active()",
    "[attr.data-active]": "active() || null",
    "[attr.aria-current]": "active() ? 'page' : null",
  },
})
export class SbNavigationMenuLink {
  readonly active = input(false, { transform: booleanAttribute });
}

export const SbNavigationMenuImports = [
  SbNavigationMenu,
  SbNavigationMenuList,
  SbNavigationMenuItem,
  SbNavigationMenuTrigger,
  SbNavigationMenuContent,
  SbNavigationMenuLink,
] as const;
