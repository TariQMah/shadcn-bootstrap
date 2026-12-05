import * as React from "react";
import { cn } from "@/lib/utils";

// Ratios with a Bootstrap utility class; any other ratio sets --bs-ratio inline.
const ratioClasses: [number, string][] = [
  [1, "ratio-1x1"],
  [4 / 3, "ratio-4x3"],
  [16 / 9, "ratio-16x9"],
  [21 / 9, "ratio-21x9"],
];

export function aspectRatioClass(ratio: number) {
  return ratioClasses.find(([value]) => Math.abs(value - ratio) < 0.001)?.[1];
}

type AspectRatioProps = React.ComponentProps<"div"> & {
  /** Width divided by height, e.g. 16 / 9. Defaults to 1. */
  ratio?: number;
};

function AspectRatio({ className, style, ratio = 1, ...props }: AspectRatioProps) {
  const ratioClass = aspectRatioClass(ratio);
  return (
    <div
      data-slot="aspect-ratio"
      className={cn("aspect-ratio", ratioClass, className)}
      style={ratioClass ? style : ({ "--bs-ratio": ratio, ...style } as React.CSSProperties)}
      {...props}
    />
  );
}

export { AspectRatio };
