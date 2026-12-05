import { Component, input } from "@angular/core";

export type EmptyMediaVariant = "default" | "icon";

@Component({ selector: "sb-empty", host: { class: "empty", "data-slot": "empty" }, template: "<ng-content />" })
export class SbEmpty {}

@Component({ selector: "sb-empty-header", host: { class: "empty-header", "data-slot": "empty-header" }, template: "<ng-content />" })
export class SbEmptyHeader {}

/** <sb-empty-media variant="icon"> */
@Component({
  selector: "sb-empty-media",
  host: {
    class: "empty-media",
    "data-slot": "empty-icon",
    "[attr.data-variant]": "variant()",
    "[class.empty-media-icon]": "variant() === 'icon'",
  },
  template: "<ng-content />",
})
export class SbEmptyMedia {
  readonly variant = input<EmptyMediaVariant>("default");
}

@Component({ selector: "sb-empty-title", host: { class: "empty-title", "data-slot": "empty-title" }, template: "<ng-content />" })
export class SbEmptyTitle {}

@Component({ selector: "sb-empty-description", host: { class: "empty-description", "data-slot": "empty-description" }, template: "<ng-content />" })
export class SbEmptyDescription {}

@Component({ selector: "sb-empty-content", host: { class: "empty-content", "data-slot": "empty-content" }, template: "<ng-content />" })
export class SbEmptyContent {}

export const SbEmptyImports = [SbEmpty, SbEmptyHeader, SbEmptyMedia, SbEmptyTitle, SbEmptyDescription, SbEmptyContent] as const;
