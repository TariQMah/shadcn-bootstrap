import type { InjectionKey, Ref } from "vue";

export const radioGroupKey: InjectionKey<{
  name: Readonly<Ref<string>>;
  disabled: Readonly<Ref<boolean | undefined>>;
  model: Ref<string | undefined>;
}> = Symbol("radio-group");

export { default as RadioGroup } from "./RadioGroup.vue";
export { default as RadioGroupItem } from "./RadioGroupItem.vue";
