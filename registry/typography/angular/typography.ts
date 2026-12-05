import { Directive } from "@angular/core";

/**
 * <article sbTypography>: a .prose container. Plain h1 to h4, p, a, blockquote, lists, tables and
 * inline code inside it get shadcn's typography, so [innerHTML] from Markdown works too.
 */
@Directive({ selector: "[sbTypography]", host: { class: "prose", "data-slot": "typography" } })
export class SbTypography {}

/** <p sbTypographyLead> */
@Directive({ selector: "[sbTypographyLead]", host: { class: "lead", "data-slot": "typography-lead" } })
export class SbTypographyLead {}

/** <div sbTypographyLarge> */
@Directive({ selector: "[sbTypographyLarge]", host: { class: "text-large", "data-slot": "typography-large" } })
export class SbTypographyLarge {}

/** <small sbTypographySmall> */
@Directive({ selector: "[sbTypographySmall]", host: { class: "text-small", "data-slot": "typography-small" } })
export class SbTypographySmall {}

/** <p sbTypographyMuted> */
@Directive({ selector: "[sbTypographyMuted]", host: { class: "text-muted", "data-slot": "typography-muted" } })
export class SbTypographyMuted {}

export const SbTypographyImports = [SbTypography, SbTypographyLead, SbTypographyLarge, SbTypographySmall, SbTypographyMuted] as const;
