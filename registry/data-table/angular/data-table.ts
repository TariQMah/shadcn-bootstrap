import { Component, Directive, input } from "@angular/core";

/**
 * Data Table chrome around Table. Sorting, filtering, pagination state and row
 * selection logic stay with the app (or a table library); these parts only
 * render the classes. Compose with Table, Button, Input, Checkbox and Pagination.
 */
@Component({
  selector: "sb-data-table",
  host: { class: "data-table", "data-slot": "data-table" },
  template: `<ng-content />`,
})
export class SbDataTable {}

@Component({
  selector: "sb-data-table-toolbar",
  host: { class: "data-table-toolbar", "data-slot": "data-table-toolbar" },
  template: `<ng-content />`,
})
export class SbDataTableToolbar {}

@Component({
  selector: "sb-data-table-content",
  host: { class: "data-table-content", "data-slot": "data-table-content" },
  template: `<ng-content />`,
})
export class SbDataTableContent {}

/**
 * <button sbDataTableColumnHeader> inside a header cell. Wire clicks in the app,
 * and put aria-sort on the <th> (the column header cell), not on this button.
 */
@Directive({
  selector: "button[sbDataTableColumnHeader]",
  host: {
    class: "data-table-column-header",
    "data-slot": "data-table-column-header",
    "[attr.type]": "type()",
  },
})
export class SbDataTableColumnHeader {
  readonly type = input<"button" | "submit" | "reset">("button");
}

/** <td sbDataTableEmpty> for the no-results row. */
@Directive({
  selector: "td[sbDataTableEmpty]",
  host: { class: "data-table-empty", "data-slot": "data-table-empty" },
})
export class SbDataTableEmpty {}

@Component({
  selector: "sb-data-table-pagination",
  host: { class: "data-table-pagination", "data-slot": "data-table-pagination" },
  template: `<ng-content />`,
})
export class SbDataTablePagination {}

export const SbDataTableImports = [
  SbDataTable,
  SbDataTableToolbar,
  SbDataTableContent,
  SbDataTableColumnHeader,
  SbDataTableEmpty,
  SbDataTablePagination,
] as const;
