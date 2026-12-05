import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input, model } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";

let nextId = 0;

/** type="button" on a <button> host unless one is given, so it doesn't submit a surrounding form. */
function defaultButtonType(type: () => string | undefined) {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  return computed(() => type() ?? (host.tagName === "BUTTON" ? "button" : null));
}

/**
 * From md (768px) up the sidebar is a column that collapses ([(open)]); below md it is Bootstrap's
 * drawer (`.md:drawer` on a <dialog>), opened by <sb-sidebar-trigger>'s data-bs-toggle="drawer" button.
 *
 * <sb-sidebar-provider [(open)]="open">          (or defaultOpen="false", uncontrolled)
 *   <sb-sidebar collapsible="icon">
 *     <sb-sidebar-header>…</sb-sidebar-header>
 *     <sb-sidebar-content>
 *       <sb-sidebar-group>
 *         <div sbSidebarGroupLabel>Application</div>
 *         <sb-sidebar-group-content>
 *           <ul sbSidebarMenu>
 *             <li sbSidebarMenuItem><a sbSidebarMenuButton isActive tooltip="Home" href="/">…<span>Home</span></a></li>
 *           </ul>
 *         </sb-sidebar-group-content>
 *       </sb-sidebar-group>
 *     </sb-sidebar-content>
 *     <button sbSidebarRail></button>
 *   </sb-sidebar>
 *   <main sbSidebarInset><sb-sidebar-trigger /> …</main>
 * </sb-sidebar-provider>
 */
@Component({
  selector: "sb-sidebar-provider",
  host: { class: "sidebar-wrapper", "data-slot": "sidebar-wrapper" },
  template: "<ng-content />",
})
export class SbSidebarProvider {
  /** The initial state when `open` isn't bound. */
  readonly defaultOpen = input(true, { transform: booleanAttribute });
  readonly open = model<boolean | undefined>(undefined);
  readonly isOpen = computed(() => this.open() ?? this.defaultOpen());
  /** id of the Sidebar's <dialog>, the drawer the mobile trigger opens. */
  readonly id = `sb-sidebar-${nextId++}`;
  readonly state = computed(() => (this.isOpen() ? "expanded" : "collapsed"));

  toggleSidebar() {
    this.open.set(!this.isOpen());
  }
}

@Component({
  selector: "sb-sidebar",
  imports: [NgTemplateOutlet],
  // The <dialog> (or <div>) is the flex item; this host element stays out of the layout.
  host: { style: "display: contents" },
  template: `<ng-template #inner><div data-slot="sidebar-inner" class="sidebar-inner"><ng-content /></div></ng-template>
    @if (collapsible() === "none") {
      <div
        data-slot="sidebar"
        class="sidebar"
        data-state="expanded"
        data-collapsible="none"
        [attr.data-variant]="variant()"
        [attr.data-side]="side()"
      ><ng-container [ngTemplateOutlet]="inner" /></div>
    } @else {
      <dialog
        data-slot="sidebar"
        class="sidebar md:drawer"
        aria-label="Sidebar"
        [class.drawer-start]="side() !== 'right'"
        [class.drawer-end]="side() === 'right'"
        [attr.id]="provider?.id"
        [attr.data-state]="provider?.state() ?? 'expanded'"
        [attr.data-collapsible]="collapsible()"
        [attr.data-variant]="variant()"
        [attr.data-side]="side()"
      ><ng-container [ngTemplateOutlet]="inner" /></dialog>
    }`,
})
export class SbSidebar {
  readonly side = input<"left" | "right">("left");
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar");
  readonly collapsible = input<"offcanvas" | "icon" | "none">("offcanvas");
  protected readonly provider = inject(SbSidebarProvider, { optional: true });
}

/** Opens the drawer below md (Bootstrap) and collapses the column from md up. */
@Component({
  selector: "sb-sidebar-trigger",
  host: { class: "sidebar-trigger", "data-slot": "sidebar-trigger" },
  template: `<button
      type="button"
      class="btn btn-text btn-icon btn-sm sidebar-trigger-mobile"
      data-bs-toggle="drawer"
      [attr.data-bs-target]="'#' + provider?.id"
      [attr.aria-controls]="provider?.id"
      aria-label="Toggle Sidebar"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg>
    </button>
    <button
      type="button"
      class="btn btn-text btn-icon btn-sm sidebar-trigger-desktop"
      [attr.aria-controls]="provider?.id"
      [attr.aria-expanded]="provider?.isOpen() ?? true"
      aria-label="Toggle Sidebar"
      (click)="provider?.toggleSidebar()"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /></svg>
    </button>`,
})
export class SbSidebarTrigger {
  protected readonly provider = inject(SbSidebarProvider, { optional: true });
}

@Directive({
  selector: "button[sbSidebarRail]",
  host: {
    type: "button",
    class: "sidebar-rail",
    "data-slot": "sidebar-rail",
    "aria-label": "Toggle Sidebar",
    title: "Toggle Sidebar",
    tabindex: "-1",
    "[attr.aria-controls]": "provider?.id",
    "(click)": "provider?.toggleSidebar()",
  },
})
export class SbSidebarRail {
  protected readonly provider = inject(SbSidebarProvider, { optional: true });
}

@Directive({ selector: "[sbSidebarInset]", host: { class: "sidebar-inset", "data-slot": "sidebar-inset" } })
export class SbSidebarInset {}

@Directive({ selector: "input[sbSidebarInput]", host: { class: "form-control sidebar-input", "data-slot": "sidebar-input" } })
export class SbSidebarInput {}

@Component({ selector: "sb-sidebar-header", host: { class: "sidebar-header", "data-slot": "sidebar-header" }, template: "<ng-content />" })
export class SbSidebarHeader {}

@Component({ selector: "sb-sidebar-footer", host: { class: "sidebar-footer", "data-slot": "sidebar-footer" }, template: "<ng-content />" })
export class SbSidebarFooter {}

@Directive({ selector: "hr[sbSidebarSeparator]", host: { class: "sidebar-separator", "data-slot": "sidebar-separator" } })
export class SbSidebarSeparator {}

@Component({ selector: "sb-sidebar-content", host: { class: "sidebar-content", "data-slot": "sidebar-content" }, template: "<ng-content />" })
export class SbSidebarContent {}

@Component({ selector: "sb-sidebar-group", host: { class: "sidebar-group", "data-slot": "sidebar-group" }, template: "<ng-content />" })
export class SbSidebarGroup {}

@Directive({ selector: "[sbSidebarGroupLabel]", host: { class: "sidebar-group-label", "data-slot": "sidebar-group-label" } })
export class SbSidebarGroupLabel {}

@Directive({
  selector: "[sbSidebarGroupAction]",
  host: { class: "sidebar-group-action", "data-slot": "sidebar-group-action", "[attr.type]": "buttonType()" },
})
export class SbSidebarGroupAction {
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

@Component({
  selector: "sb-sidebar-group-content",
  host: { class: "sidebar-group-content", "data-slot": "sidebar-group-content" },
  template: "<ng-content />",
})
export class SbSidebarGroupContent {}

@Directive({ selector: "ul[sbSidebarMenu]", host: { class: "sidebar-menu", "data-slot": "sidebar-menu" } })
export class SbSidebarMenu {}

@Directive({ selector: "li[sbSidebarMenuItem]", host: { class: "sidebar-menu-item", "data-slot": "sidebar-menu-item" } })
export class SbSidebarMenuItem {}

/** On <a> or <button>. `tooltip` is shown (by Bootstrap's tooltip) only while collapsed to icons. */
@Directive({
  selector: "[sbSidebarMenuButton]",
  host: {
    class: "sidebar-menu-button",
    "data-slot": "sidebar-menu-button",
    "[attr.data-size]": "size()",
    "[attr.data-active]": "isActive()",
    "[attr.aria-current]": "isActive() ? 'page' : null",
    "[attr.type]": "buttonType()",
    "[class.active]": "isActive()",
    "[class.sidebar-menu-button-outline]": "variant() === 'outline'",
    "[class.sidebar-menu-button-sm]": "size() === 'sm'",
    "[class.sidebar-menu-button-lg]": "size() === 'lg'",
    "[attr.data-bs-toggle]": "tooltip() ? 'tooltip' : null",
    "[attr.data-bs-title]": "tooltip() || null",
    "[attr.data-bs-placement]": "tooltip() ? 'right' : null",
    "[attr.data-bs-custom-class]": "tooltip() ? 'sidebar-tooltip' : null",
  },
})
export class SbSidebarMenuButton {
  readonly isActive = input(false, { transform: booleanAttribute });
  readonly variant = input<"default" | "outline">("default");
  readonly size = input<"default" | "sm" | "lg">("default");
  readonly tooltip = input<string>();
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

@Directive({
  selector: "[sbSidebarMenuAction]",
  host: {
    class: "sidebar-menu-action",
    "data-slot": "sidebar-menu-action",
    "[class.sidebar-menu-action-hover]": "showOnHover()",
    "[attr.type]": "buttonType()",
  },
})
export class SbSidebarMenuAction {
  readonly showOnHover = input(false, { transform: booleanAttribute });
  readonly type = input<string>();
  protected readonly buttonType = defaultButtonType(this.type);
}

@Component({
  selector: "sb-sidebar-menu-badge",
  host: { class: "sidebar-menu-badge", "data-slot": "sidebar-menu-badge" },
  template: "<ng-content />",
})
export class SbSidebarMenuBadge {}

@Component({
  selector: "sb-sidebar-menu-skeleton",
  host: { class: "sidebar-menu-skeleton", "data-slot": "sidebar-menu-skeleton" },
  template: `@if (showIcon()) {
      <div data-slot="sidebar-menu-skeleton-icon" class="sidebar-menu-skeleton-icon"></div>
    }
    <div data-slot="sidebar-menu-skeleton-text" class="sidebar-menu-skeleton-text" [style.--sb-skeleton-width]="width"></div>`,
})
export class SbSidebarMenuSkeleton {
  readonly showIcon = input(false, { transform: booleanAttribute });
  // A width between 50% and 90%. It comes from a module-level counter, so with SSR the server and
  // the client can pick different widths; hydration then applies the client's.
  protected readonly width = `${50 + ((nextId++ * 37) % 41)}%`;
}

@Directive({ selector: "ul[sbSidebarMenuSub]", host: { class: "sidebar-menu-sub", "data-slot": "sidebar-menu-sub" } })
export class SbSidebarMenuSub {}

@Directive({ selector: "li[sbSidebarMenuSubItem]", host: { class: "sidebar-menu-sub-item", "data-slot": "sidebar-menu-sub-item" } })
export class SbSidebarMenuSubItem {}

@Directive({
  selector: "[sbSidebarMenuSubButton]",
  host: {
    class: "sidebar-menu-sub-button",
    "data-slot": "sidebar-menu-sub-button",
    "[attr.data-size]": "size()",
    "[attr.data-active]": "isActive()",
    "[attr.aria-current]": "isActive() ? 'page' : null",
    "[class.active]": "isActive()",
    "[class.sidebar-menu-sub-button-sm]": "size() === 'sm'",
  },
})
export class SbSidebarMenuSubButton {
  readonly isActive = input(false, { transform: booleanAttribute });
  readonly size = input<"sm" | "md">("md");
}

export const SbSidebarImports = [
  SbSidebarProvider,
  SbSidebar,
  SbSidebarTrigger,
  SbSidebarRail,
  SbSidebarInset,
  SbSidebarInput,
  SbSidebarHeader,
  SbSidebarFooter,
  SbSidebarSeparator,
  SbSidebarContent,
  SbSidebarGroup,
  SbSidebarGroupLabel,
  SbSidebarGroupAction,
  SbSidebarGroupContent,
  SbSidebarMenu,
  SbSidebarMenuItem,
  SbSidebarMenuButton,
  SbSidebarMenuAction,
  SbSidebarMenuBadge,
  SbSidebarMenuSkeleton,
  SbSidebarMenuSub,
  SbSidebarMenuSubItem,
  SbSidebarMenuSubButton,
] as const;
