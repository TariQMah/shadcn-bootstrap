import { cn } from "@/lib/utils";

export { default as Message } from "./Message.vue";
export { default as MessageGroup } from "./MessageGroup.vue";
export { default as MessageAvatar } from "./MessageAvatar.vue";
export { default as MessageContent } from "./MessageContent.vue";
export { default as MessageHeader } from "./MessageHeader.vue";
export { default as MessageFooter } from "./MessageFooter.vue";

const aligns = {
  start: "",
  end: "message-end",
} as const;

export type MessageAlign = keyof typeof aligns;

export function messageVariants({
  align = "start",
  class: className,
}: { align?: MessageAlign; class?: string } = {}) {
  return cn("message", aligns[align], className);
}
