import { Component, Directive, input } from "@angular/core";

/**
 * <sb-table> renders the horizontal scroll container and the <table class="table"> inside it;
 * its content (caption, thead, tbody, tfoot) is projected into the table.
 *
 * Angular always applies a static `class` to the host, so `class` on <sb-table> styles the
 * scroll container. Pass classes for the <table> (where React and Vue put `className`/`class`)
 * through `tableClass`: <sb-table tableClass="table-fixed">.
 */
@Component({
  selector: "sb-table",
  host: { class: "table-container", "data-slot": "table-container" },
  template: `<table class="table" [class]="tableClass()" data-slot="table"><ng-content /></table>`,
})
export class SbTable {
  readonly tableClass = input<string>("");
}

/** <thead sbTableHeader> */
@Directive({ selector: "thead[sbTableHeader]", host: { "data-slot": "table-header" } })
export class SbTableHeader {}

/** <tbody sbTableBody> */
@Directive({ selector: "tbody[sbTableBody]", host: { "data-slot": "table-body" } })
export class SbTableBody {}

/** <tfoot sbTableFooter> */
@Directive({ selector: "tfoot[sbTableFooter]", host: { "data-slot": "table-footer" } })
export class SbTableFooter {}

/** <tr sbTableRow>; add data-state="selected" to highlight a selected row. */
@Directive({ selector: "tr[sbTableRow]", host: { "data-slot": "table-row" } })
export class SbTableRow {}

/** <th sbTableHead> */
@Directive({ selector: "th[sbTableHead]", host: { "data-slot": "table-head" } })
export class SbTableHead {}

/** <td sbTableCell> */
@Directive({ selector: "td[sbTableCell]", host: { "data-slot": "table-cell" } })
export class SbTableCell {}

/** <caption sbTableCaption> */
@Directive({ selector: "caption[sbTableCaption]", host: { "data-slot": "table-caption" } })
export class SbTableCaption {}

export const SbTableImports = [
  SbTable, SbTableHeader, SbTableBody, SbTableFooter, SbTableRow, SbTableHead, SbTableCell, SbTableCaption,
] as const;
