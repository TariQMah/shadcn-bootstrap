import * as React from "react";
import { cn } from "@/lib/utils";

const aligns = {
  "inline-start": "",
  "inline-end": "",
  "block-start": "input-group-text-block-start",
  "block-end": "input-group-text-block-end",
} as const;

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-group" role="group" className={cn("input-group", className)} {...props} />;
}

type InputGroupAddonProps = React.ComponentProps<"div"> & {
  /** Inline addons sit where you place them (before or after the input). */
  align?: keyof typeof aligns;
};

function InputGroupAddon({ className, align = "inline-start", ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn("input-group-text", aligns[align], className)}
      {...props}
    />
  );
}

export { InputGroup, InputGroupAddon };
