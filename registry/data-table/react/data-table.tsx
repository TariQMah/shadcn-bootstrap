/**
 * Data Table chrome around Table. Sorting, filtering, pagination state and row
 * selection logic stay with the app (or a table library such as TanStack Table);
 * these parts only map props to classes. Compose with Table, Button, Input,
 * Checkbox and Pagination.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

function DataTable({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="data-table" className={cn("data-table", className)} {...props} />;
}

function DataTableToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="data-table-toolbar" className={cn("data-table-toolbar", className)} {...props} />;
}

function DataTableContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="data-table-content" className={cn("data-table-content", className)} {...props} />;
}

/**
 * Put inside a TableHead. Wire clicks in the app, and put aria-sort on the
 * TableHead (the column header cell), not on this button.
 */
function DataTableColumnHeader({ className, type = "button", ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type={type}
      data-slot="data-table-column-header"
      className={cn("data-table-column-header", className)}
      {...props}
    />
  );
}

/** Use in place of TableCell for the no-results row. */
function DataTableEmpty({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="data-table-empty" className={cn("data-table-empty", className)} {...props} />;
}

function DataTablePagination({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="data-table-pagination" className={cn("data-table-pagination", className)} {...props} />;
}

export {
  DataTable,
  DataTableToolbar,
  DataTableContent,
  DataTableColumnHeader,
  DataTableEmpty,
  DataTablePagination,
};
