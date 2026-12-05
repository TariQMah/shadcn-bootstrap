import { Component, Directive, booleanAttribute, computed, input } from "@angular/core";
import { buttonVariants, type ButtonSize } from "./button";

/** <nav sbPagination> */
@Directive({
  selector: "nav[sbPagination]",
  host: { class: "pagination-nav", role: "navigation", "aria-label": "pagination", "data-slot": "pagination" },
})
export class SbPagination {}

/** <ul sbPaginationContent> */
@Directive({ selector: "ul[sbPaginationContent]", host: { class: "pagination", "data-slot": "pagination-content" } })
export class SbPaginationContent {}

/** <li sbPaginationItem> */
@Directive({ selector: "li[sbPaginationItem]", host: { class: "page-item", "data-slot": "pagination-item" } })
export class SbPaginationItem {}

/** <a sbPaginationLink href="…" isActive> (outline when active, ghost otherwise) */
@Directive({
  selector: "a[sbPaginationLink]",
  host: {
    "data-slot": "pagination-link",
    "[attr.aria-current]": "isActive() ? 'page' : null",
    "[attr.data-active]": "isActive() ? 'true' : null",
    "[class]": "classes()",
  },
})
export class SbPaginationLink {
  readonly isActive = input(false, { transform: booleanAttribute });
  readonly size = input<ButtonSize>("icon");
  protected readonly classes = computed(() =>
    buttonVariants({ variant: this.isActive() ? "outline" : "ghost", size: this.size() }),
  );
}

const chevronLeft = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>`;
const chevronRight = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`;

/** <a sbPaginationPrevious href="…"></a> */
@Component({
  selector: "a[sbPaginationPrevious]",
  host: {
    "aria-label": "Go to previous page",
    "data-slot": "pagination-link",
    "[class]": "classes()",
  },
  template: `${chevronLeft}<span class="d-none sm:d-block">Previous</span>`,
})
export class SbPaginationPrevious {
  readonly size = input<ButtonSize>("default");
  protected readonly classes = computed(() => `${buttonVariants({ variant: "ghost", size: this.size() })} pagination-previous`);
}

/** <a sbPaginationNext href="…"></a> */
@Component({
  selector: "a[sbPaginationNext]",
  host: {
    "aria-label": "Go to next page",
    "data-slot": "pagination-link",
    "[class]": "classes()",
  },
  template: `<span class="d-none sm:d-block">Next</span>${chevronRight}`,
})
export class SbPaginationNext {
  readonly size = input<ButtonSize>("default");
  protected readonly classes = computed(() => `${buttonVariants({ variant: "ghost", size: this.size() })} pagination-next`);
}

/** <span sbPaginationEllipsis></span>; screen readers hear "More pages", the icon is hidden. */
@Component({
  selector: "span[sbPaginationEllipsis]",
  host: { class: "pagination-ellipsis", "data-slot": "pagination-ellipsis" },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
    </svg>
    <span class="visually-hidden">More pages</span>`,
})
export class SbPaginationEllipsis {}

export const SbPaginationImports = [
  SbPagination, SbPaginationContent, SbPaginationItem, SbPaginationLink,
  SbPaginationPrevious, SbPaginationNext, SbPaginationEllipsis,
] as const;
