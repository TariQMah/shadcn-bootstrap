import { Component } from "@angular/core";

/** <sb-skeleton style="width: 250px; height: 1rem" /> */
@Component({ selector: "sb-skeleton", host: { class: "skeleton", "data-slot": "skeleton" }, template: "" })
export class SbSkeleton {}
