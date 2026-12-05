import { Component, Directive, ElementRef, computed, inject, input } from "@angular/core";

/** <nav sbBreadcrumb> */
@Directive({ selector: "nav[sbBreadcrumb]", host: { "aria-label": "breadcrumb", "data-slot": "breadcrumb" } })
export class SbBreadcrumb {}

/** <ol sbBreadcrumbList> */
@Directive({ selector: "ol[sbBreadcrumbList]", host: { class: "breadcrumb", "data-slot": "breadcrumb-list" } })
export class SbBreadcrumbList {}

/** <li sbBreadcrumbItem> */
@Directive({ selector: "li[sbBreadcrumbItem]", host: { class: "breadcrumb-item", "data-slot": "breadcrumb-item" } })
export class SbBreadcrumbItem {}

/**
 * <a sbBreadcrumbLink href="…">, <a sbBreadcrumbLink routerLink="…"> or <button sbBreadcrumbLink> (e.g. a menu trigger).
 * A <button> host gets type="button" unless one is given, so it doesn't submit a surrounding form.
 */
@Directive({
  selector: "a[sbBreadcrumbLink], button[sbBreadcrumbLink]",
  host: { class: "breadcrumb-link", "data-slot": "breadcrumb-link", "[attr.type]": "buttonType()" },
})
export class SbBreadcrumbLink {
  readonly type = input<"button" | "submit" | "reset">();
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  protected readonly buttonType = computed(() => this.type() ?? (this.host.tagName === "BUTTON" ? "button" : null));
}

/** <span sbBreadcrumbPage> */
@Directive({
  selector: "span[sbBreadcrumbPage]",
  host: { class: "breadcrumb-link active", role: "link", "aria-disabled": "true", "aria-current": "page", "data-slot": "breadcrumb-page" },
})
export class SbBreadcrumbPage {}

/** <li sbBreadcrumbSeparator></li>: empty, it shows the default chevron (mirrored in RTL); project an icon to replace it. */
@Component({
  selector: "li[sbBreadcrumbSeparator]",
  host: { class: "breadcrumb-divider", role: "presentation", "aria-hidden": "true", "data-slot": "breadcrumb-separator" },
  template: "<ng-content />",
})
export class SbBreadcrumbSeparator {}

/** <span sbBreadcrumbEllipsis></span> */
@Component({
  selector: "span[sbBreadcrumbEllipsis]",
  host: { class: "breadcrumb-ellipsis", role: "presentation", "aria-hidden": "true", "data-slot": "breadcrumb-ellipsis" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
    </svg>
    <span class="visually-hidden">More</span>`,
})
export class SbBreadcrumbEllipsis {}

export const SbBreadcrumbImports = [
  SbBreadcrumb, SbBreadcrumbList, SbBreadcrumbItem, SbBreadcrumbLink,
  SbBreadcrumbPage, SbBreadcrumbSeparator, SbBreadcrumbEllipsis,
] as const;
