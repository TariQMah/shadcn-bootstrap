import type { InjectionKey } from "vue";

export { default as Popover } from "./Popover.vue";
export { default as PopoverTrigger } from "./PopoverTrigger.vue";
export { default as PopoverContent } from "./PopoverContent.vue";
export { default as PopoverHeader } from "./PopoverHeader.vue";
export { default as PopoverTitle } from "./PopoverTitle.vue";
export { default as PopoverDescription } from "./PopoverDescription.vue";

/** The id that ties PopoverTrigger (popovertarget) to PopoverContent. */
export const popoverKey: InjectionKey<string> = Symbol("popover");
