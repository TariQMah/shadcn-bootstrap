import { Component, computed, input } from "@angular/core";

const aligns = {
  start: "",
  end: "message-end",
} as const;

export type MessageAlign = keyof typeof aligns;

export function messageVariants({ align = "start" }: { align?: MessageAlign } = {}) {
  return ["message", aligns[align]].filter(Boolean).join(" ");
}

@Component({ selector: "sb-message-group", host: { class: "message-group", "data-slot": "message-group" }, template: "<ng-content />" })
export class SbMessageGroup {}

/** <sb-message align="end"> */
@Component({
  selector: "sb-message",
  host: {
    "data-slot": "message",
    "[attr.data-align]": "align()",
    // A static align="…" would stay on the host as HTML's legacy align attribute (Blink and WebKit turn it into text-align).
    "[attr.align]": "null",
    "[class]": "classes()",
  },
  template: "<ng-content />",
})
export class SbMessage {
  readonly align = input<MessageAlign>("start");
  protected readonly classes = computed(() => messageVariants({ align: this.align() }));
}

@Component({ selector: "sb-message-avatar", host: { class: "message-avatar", "data-slot": "message-avatar" }, template: "<ng-content />" })
export class SbMessageAvatar {}

@Component({ selector: "sb-message-content", host: { class: "message-content", "data-slot": "message-content" }, template: "<ng-content />" })
export class SbMessageContent {}

@Component({ selector: "sb-message-header", host: { class: "message-header", "data-slot": "message-header" }, template: "<ng-content />" })
export class SbMessageHeader {}

@Component({ selector: "sb-message-footer", host: { class: "message-footer", "data-slot": "message-footer" }, template: "<ng-content />" })
export class SbMessageFooter {}

export const SbMessageImports = [
  SbMessageGroup, SbMessage, SbMessageAvatar, SbMessageContent, SbMessageHeader, SbMessageFooter,
] as const;
