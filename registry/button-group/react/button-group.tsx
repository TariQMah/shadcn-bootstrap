import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonGroupProps = React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" };

function ButtonGroup({ className, orientation = "horizontal", ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(orientation === "vertical" ? "btn-group-vertical" : "btn-group", className)}
      {...props}
    />
  );
}

type ButtonGroupSeparatorProps = React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" };

function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: ButtonGroupSeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="button-group-separator"
      className={cn("btn-group-separator", className)}
      {...props}
    />
  );
}

function ButtonGroupText({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="button-group-text" className={cn("btn-group-text", className)} {...props} />;
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText };
