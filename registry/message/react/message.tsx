import * as React from "react";
import { cn } from "@/lib/utils";

const aligns = {
  start: "",
  end: "message-end",
} as const;

export type MessageAlign = keyof typeof aligns;

export function messageVariants({
  align = "start",
  className,
}: { align?: MessageAlign; className?: string } = {}) {
  return cn("message", aligns[align], className);
}

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-group" className={cn("message-group", className)} {...props} />;
}

type MessageProps = React.ComponentProps<"div"> & { align?: MessageAlign };

function Message({ className, align = "start", ...props }: MessageProps) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={messageVariants({ align, className })}
      {...props}
    />
  );
}

function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-avatar" className={cn("message-avatar", className)} {...props} />;
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-content" className={cn("message-content", className)} {...props} />;
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-header" className={cn("message-header", className)} {...props} />;
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-footer" className={cn("message-footer", className)} {...props} />;
}

export { Message, MessageGroup, MessageAvatar, MessageContent, MessageHeader, MessageFooter };
