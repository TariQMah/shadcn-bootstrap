import { Component } from "@angular/core";

@Component({ selector: "sb-chart-container", host: { class: "chart", "data-slot": "chart" }, template: "<ng-content />" })
export class SbChartContainer {}

@Component({ selector: "sb-chart-tooltip", host: { class: "chart-tooltip", "data-slot": "chart-tooltip" }, template: "<ng-content />" })
export class SbChartTooltip {}

@Component({
  selector: "sb-chart-tooltip-content",
  host: { class: "chart-tooltip-content", "data-slot": "chart-tooltip-content" },
  template: "<ng-content />",
})
export class SbChartTooltipContent {}

@Component({ selector: "sb-chart-legend", host: { class: "chart-legend", "data-slot": "chart-legend" }, template: "<ng-content />" })
export class SbChartLegend {}

@Component({
  selector: "sb-chart-legend-content",
  host: { class: "chart-legend-content", "data-slot": "chart-legend-content" },
  template: "<ng-content />",
})
export class SbChartLegendContent {}

export const SbChartImports = [
  SbChartContainer,
  SbChartTooltip,
  SbChartTooltipContent,
  SbChartLegend,
  SbChartLegendContent,
] as const;
