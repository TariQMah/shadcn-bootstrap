import * as React from "react";
import { cn } from "@/lib/utils";

type ProgressProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 to max. null or undefined = indeterminate (no aria-valuenow, empty bar). */
  value?: number | null;
  max?: number;
};

function Progress({ className, value, max = 100, ...props }: ProgressProps) {
  const determinate = value != null;
  const percent = determinate && max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={determinate ? value : undefined}
      data-slot="progress"
      data-state={!determinate ? "indeterminate" : value >= max ? "complete" : "loading"}
      className={cn("progress", className)}
      {...props}
    >
      <div data-slot="progress-indicator" className="progress-bar" style={{ width: `${percent}%` }} />
    </div>
  );
}

export { Progress };
