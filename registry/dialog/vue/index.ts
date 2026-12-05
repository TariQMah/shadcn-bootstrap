import type { InjectionKey, Ref } from "vue";

// Dialog provides the id that links trigger, content, title and description.
export const dialogKey: InjectionKey<{ id: Readonly<Ref<string>> }> = Symbol("dialog");

export { default as Dialog } from "./Dialog.vue";
export { default as DialogClose } from "./DialogClose.vue";
export { default as DialogContent } from "./DialogContent.vue";
export { default as DialogDescription } from "./DialogDescription.vue";
export { default as DialogFooter } from "./DialogFooter.vue";
export { default as DialogHeader } from "./DialogHeader.vue";
export { default as DialogTitle } from "./DialogTitle.vue";
export { default as DialogTrigger } from "./DialogTrigger.vue";
