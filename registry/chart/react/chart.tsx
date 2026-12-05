import * as React from "react";
import { cn } from "@/lib/utils";

// Chart: theme tokens and chrome for charts. Bootstrap 6 has no chart base.
// --chart-1…5 are defined in themes; .chart aliases them as --bs-chart-* for
// series colors.
//
// Unlike shadcn/ui, this port does NOT wrap Recharts (or any chart library).
// Wire Recharts, Chart.js, etc. in the app and point series fills at
// var(--chart-1)…var(--chart-5). These components only render presentational
// containers for the plot, tooltip and legend.

function ChartContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chart" className={cn("chart", className)} {...props} />;
}

function ChartTooltip({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chart-tooltip" className={cn("chart-tooltip", className)} {...props} />;
}

function ChartTooltipContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="chart-tooltip-content" className={cn("chart-tooltip-content", className)} {...props} />
  );
}

function ChartLegend({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="chart-legend" className={cn("chart-legend", className)} {...props} />;
}

function ChartLegendContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="chart-legend-content" className={cn("chart-legend-content", className)} {...props} />
  );
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent };
