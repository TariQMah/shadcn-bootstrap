import type { InjectionKey, Ref } from "vue";

export const selectKey: InjectionKey<{
  model: Ref<string | undefined>;
  label: Readonly<Ref<string | undefined>>;
  disabled: Readonly<Ref<boolean | undefined>>;
  contentId: string;
}> = Symbol("select");

export const selectGroupKey: InjectionKey<string> = Symbol("select-group");

export { default as Select } from "./Select.vue";
export { default as SelectTrigger } from "./SelectTrigger.vue";
export { default as SelectValue } from "./SelectValue.vue";
export { default as SelectContent } from "./SelectContent.vue";
export { default as SelectGroup } from "./SelectGroup.vue";
export { default as SelectLabel } from "./SelectLabel.vue";
export { default as SelectItem } from "./SelectItem.vue";
export { default as SelectSeparator } from "./SelectSeparator.vue";
