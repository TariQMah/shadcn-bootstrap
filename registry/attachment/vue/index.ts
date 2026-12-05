import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

export { default as Attachment } from "./Attachment.vue";
export { default as AttachmentGroup } from "./AttachmentGroup.vue";
export { default as AttachmentMedia } from "./AttachmentMedia.vue";
export { default as AttachmentContent } from "./AttachmentContent.vue";
export { default as AttachmentTitle } from "./AttachmentTitle.vue";
export { default as AttachmentDescription } from "./AttachmentDescription.vue";
export { default as AttachmentActions } from "./AttachmentActions.vue";
export { default as AttachmentAction } from "./AttachmentAction.vue";
export { default as AttachmentTrigger } from "./AttachmentTrigger.vue";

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
  class: className,
}: {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
  class?: string;
} = {}) {
  return cn("attachment", states[state], sizes[size], orientations[orientation], className);
}

export function attachmentMediaVariants({
  variant = "icon",
  class: className,
}: { variant?: AttachmentMediaVariant; class?: string } = {}) {
  return cn("attachment-media", mediaVariants[variant], className);
}

export function attachmentActionVariants({
  variant = "ghost",
  size = "icon-sm",
  class: className,
}: { variant?: ButtonVariant; size?: ButtonSize; class?: string } = {}) {
  return cn("attachment-action", buttonVariants({ variant, size, class: className }));
}
