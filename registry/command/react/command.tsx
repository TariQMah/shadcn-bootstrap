"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// shadcn's Command on custom .command classes. Bootstrap's Combobox is a form select,
// not a palette. No cmdk and no filtering: the list is static; the app filters.
// No listbox/option roles either: items are plain buttons (Tab moves between them),
// since a listbox would promise arrow-key focus the component doesn't implement.
// CommandDialog composes Dialog (wrap it in <Dialog> with a DialogTrigger).

function Command({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="command" className={cn("command", className)} {...props} />;
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  className,
  showCloseButton = true,
  children,
  ...props
}: React.ComponentProps<typeof DialogContent> & {
  title?: string;
  description?: string;
}) {
  return (
    <DialogContent
      data-slot="command-dialog"
      className={cn("command-dialog", className)}
      showCloseButton={showCloseButton}
      {...props}
    >
      <DialogHeader className="visually-hidden">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <div data-slot="command" className="command">
        {children}
      </div>
    </DialogContent>
  );
}

/**
 * Search field. Props go to the <input>; the wrapper and icon are built in.
 * Without an aria-label, the placeholder labels it.
 */
function CommandInput({ className, placeholder, "aria-label": ariaLabel, ...props }: React.ComponentProps<"input">) {
  return (
    <div data-slot="command-input-wrapper" className="command-input-wrapper">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        autoComplete="off"
        data-slot="command-input"
        className={cn("command-input", className)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="command-list" className={cn("command-list", className)} {...props} />;
}

function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="command-empty" className={cn("command-empty", className)} {...props} />;
}

function CommandGroup({
  className,
  heading,
  children,
  ...props
}: React.ComponentProps<"div"> & { heading?: React.ReactNode }) {
  const headingId = React.useId();
  return (
    <div
      data-slot="command-group"
      role="group"
      aria-labelledby={heading != null ? headingId : undefined}
      className={cn("command-group", className)}
      {...props}
    >
      {heading != null && (
        <div data-slot="command-group-heading" id={headingId} className="command-group-heading">
          {heading}
        </div>
      )}
      {children}
    </div>
  );
}

function CommandSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr data-slot="command-separator" className={cn("command-separator", className)} {...props} />;
}

function CommandItem({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="command-item"
      className={cn("command-item", className)}
      {...props}
    />
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="command-shortcut" className={cn("command-shortcut", className)} {...props} />;
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
