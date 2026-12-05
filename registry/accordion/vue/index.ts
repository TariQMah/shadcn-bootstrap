import type { InjectionKey, Ref } from "vue";

export const accordionKey: InjectionKey<{
  type: Readonly<Ref<"single" | "multiple">>;
  name: string;
  model: Ref<string | string[] | undefined>;
}> = Symbol("accordion");

export const accordionItemKey: InjectionKey<{ disabled: Readonly<Ref<boolean | undefined>> }> = Symbol("accordion-item");

export { default as Accordion } from "./Accordion.vue";
export { default as AccordionItem } from "./AccordionItem.vue";
export { default as AccordionTrigger } from "./AccordionTrigger.vue";
export { default as AccordionContent } from "./AccordionContent.vue";
