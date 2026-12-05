import { Component, Directive, computed, input } from "@angular/core";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";

const states = {
  idle: "attachment-idle",
  uploading: "attachment-uploading",
  processing: "attachment-processing",
  error: "attachment-error",
  done: "",
} as const;

const sizes = {
  default: "",
  sm: "attachment-sm",
  xs: "attachment-xs",
} as const;

const orientations = {
  horizontal: "",
  vertical: "attachment-vertical",
} as const;

const mediaVariants = {
  icon: "",
  image: "attachment-media-image",
} as const;

export type AttachmentState = keyof typeof states;
export type AttachmentSize = keyof typeof sizes;
export type AttachmentOrientation = keyof typeof orientations;
export type AttachmentMediaVariant = keyof typeof mediaVariants;

export function attachmentVariants({
  state = "done",
  size = "default",
  orientation = "horizontal",
}: {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
} = {}) {
  return ["attachment", states[state], sizes[size], orientations[orientation]].filter(Boolean).join(" ");
}

/**
 * <sb-attachment-group aria-label="Attachments">: a horizontally scrolling row of attachments.
 * It is a group and a tab stop by default so keyboard users can scroll it.
 */
@Component({
  selector: "sb-attachment-group",
  host: { class: "attachment-group", role: "group", tabindex: "0", "data-slot": "attachment-group" },
  template: "<ng-content />",
})
export class SbAttachmentGroup {}

/** <sb-attachment state="uploading" size="sm" orientation="vertical"> */
@Component({
  selector: "sb-attachment",
  host: {
    "data-slot": "attachment",
    "[attr.data-state]": "state()",
    "[attr.data-size]": "size()",
    "[attr.data-orientation]": "orientation()",
    "[attr.aria-busy]": "busy() || null",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbAttachment {
  readonly state = input<AttachmentState>("done");
  readonly size = input<AttachmentSize>("default");
  readonly orientation = input<AttachmentOrientation>("horizontal");
  protected readonly busy = computed(() => this.state() === "uploading" || this.state() === "processing");
  protected readonly classes = computed(() =>
    attachmentVariants({ state: this.state(), size: this.size(), orientation: this.orientation() }),
  );
}

/** <sb-attachment-media variant="image"> */
@Component({
  selector: "sb-attachment-media",
  host: {
    "data-slot": "attachment-media",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbAttachmentMedia {
  readonly variant = input<AttachmentMediaVariant>("icon");
  protected readonly classes = computed(() =>
    ["attachment-media", mediaVariants[this.variant()]].filter(Boolean).join(" "),
  );
}

@Component({ selector: "sb-attachment-content", host: { class: "attachment-content", "data-slot": "attachment-content" }, template: "<ng-content />" })
export class SbAttachmentContent {}

@Component({ selector: "sb-attachment-title", host: { class: "attachment-title", "data-slot": "attachment-title" }, template: "<ng-content />" })
export class SbAttachmentTitle {}

/** <p sbAttachmentDescription> */
@Directive({ selector: "p[sbAttachmentDescription]", host: { class: "attachment-description", "data-slot": "attachment-description" } })
export class SbAttachmentDescription {}

@Component({ selector: "sb-attachment-actions", host: { class: "attachment-actions", "data-slot": "attachment-actions" }, template: "<ng-content />" })
export class SbAttachmentActions {}

/** <button sbAttachmentAction> */
@Directive({
  selector: "button[sbAttachmentAction]",
  host: {
    "data-slot": "attachment-action",
    "[class]": "classes()",
  },
})
export class SbAttachmentAction {
  readonly variant = input<ButtonVariant>("ghost");
  readonly size = input<ButtonSize>("icon-sm");
  protected readonly classes = computed(() =>
    ["attachment-action", buttonVariants({ variant: this.variant(), size: this.size() })].join(" "),
  );
}

/** <button sbAttachmentTrigger>, or <a sbAttachmentTrigger href="…"> */
@Directive({
  selector: "button[sbAttachmentTrigger], a[sbAttachmentTrigger]",
  host: { class: "attachment-trigger", "data-slot": "attachment-trigger" },
})
export class SbAttachmentTrigger {}

export const SbAttachmentImports = [
  SbAttachmentGroup, SbAttachment, SbAttachmentMedia, SbAttachmentContent, SbAttachmentTitle,
  SbAttachmentDescription, SbAttachmentActions, SbAttachmentAction, SbAttachmentTrigger,
] as const;
