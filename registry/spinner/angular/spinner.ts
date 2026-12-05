import { Component } from "@angular/core";

/** <svg sbSpinner></svg>: lucide's loader-circle, spun by Bootstrap's .spinner-rotate. */
@Component({
  selector: "svg[sbSpinner]",
  host: {
    class: "spinner spinner-rotate",
    "data-slot": "spinner",
    role: "status",
    "aria-label": "Loading",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  },
  template: `<svg:path d="M21 12a9 9 0 1 1-6.219-8.56" />`,
})
export class SbSpinner {}
