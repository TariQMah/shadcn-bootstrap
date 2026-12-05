import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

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
  className,
}: {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
  className?: string;
} = {}) {
  return cn("attachment", states[state], sizes[size], orientations[orientation], className);
}

/**
 * A horizontally scrolling row of attachments. It is a group and a tab stop by default so
 * keyboard users can scroll it; give it an aria-label.
 */
function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      tabIndex={0}
      data-slot="attachment-group"
      className={cn("attachment-group", className)}
      {...props}
    />
  );
}

type AttachmentProps = React.ComponentProps<"div"> & {
  state?: AttachmentState;
  size?: AttachmentSize;
  orientation?: AttachmentOrientation;
};

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: AttachmentProps) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      aria-busy={state === "uploading" || state === "processing" ? true : undefined}
      className={attachmentVariants({ state, size, orientation, className })}
      {...props}
    />
  );
}

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & { variant?: AttachmentMediaVariant }) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn("attachment-media", mediaVariants[variant], className)}
      {...props}
    />
  );
}

function AttachmentContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-content" className={cn("attachment-content", className)} {...props} />;
}

function AttachmentTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-title" className={cn("attachment-title", className)} {...props} />;
}

function AttachmentDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="attachment-description" className={cn("attachment-description", className)} {...props} />;
}

function AttachmentActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-actions" className={cn("attachment-actions", className)} {...props} />;
}

type AttachmentActionProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

function AttachmentAction({
  className,
  variant = "ghost",
  size = "icon-sm",
  type = "button",
  ...props
}: AttachmentActionProps) {
  return (
    <button
      type={type}
      data-slot="attachment-action"
      className={cn("attachment-action", buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

type AttachmentTriggerProps = React.ComponentProps<"button"> & {
  /** Render the single child element (e.g. an <a>) with the trigger classes. */
  asChild?: boolean;
};

function AttachmentTrigger({ className, asChild = false, children, ...props }: AttachmentTriggerProps) {
  const classes = cn("attachment-trigger", className);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...(props as Record<string, unknown>),
      "data-slot": "attachment-trigger",
      className: cn(classes, children.props.className),
    } as React.Attributes & { className: string });
  }
  return (
    <button type="button" data-slot="attachment-trigger" className={classes} {...props}>
      {children}
    </button>
  );
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
};
