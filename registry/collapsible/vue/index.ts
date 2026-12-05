import type { InjectionKey, Ref } from "vue";

export const collapsibleKey: InjectionKey<{
  contentId: string;
  open: Readonly<Ref<boolean>>;
  disabled: Readonly<Ref<boolean | undefined>>;
}> = Symbol("collapsible");

export { default as Collapsible } from "./Collapsible.vue";
export { default as CollapsibleTrigger } from "./CollapsibleTrigger.vue";
export { default as CollapsibleContent } from "./CollapsibleContent.vue";
