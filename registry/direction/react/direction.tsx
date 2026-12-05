"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type Direction = "ltr" | "rtl";

const DirectionContext = React.createContext<Direction>("ltr");

type DirectionProviderProps = Omit<React.ComponentProps<"div">, "dir"> & {
  dir?: Direction;
  /** Same as dir, matching shadcn's prop name. Wins over dir when both are set. */
  direction?: Direction;
};

/**
 * Sets the reading direction for its subtree with the HTML dir attribute. Its wrapper has
 * display: contents, so it doesn't affect layout. Read the value with useDirection().
 */
function DirectionProvider({ dir, direction, className, ...props }: DirectionProviderProps) {
  const value = direction ?? dir ?? "ltr";
  return (
    <DirectionContext value={value}>
      <div data-slot="direction" dir={value} className={cn("direction", className)} {...props} />
    </DirectionContext>
  );
}

function useDirection(): Direction {
  return React.useContext(DirectionContext);
}

export { DirectionProvider, useDirection };
