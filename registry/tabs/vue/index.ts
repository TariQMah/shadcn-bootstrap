import type { InjectionKey, Ref } from "vue";

export const tabsKey: InjectionKey<{
  baseId: string;
  model: Ref<string | undefined>;
  orientation: Readonly<Ref<"horizontal" | "vertical">>;
}> = Symbol("tabs");

// Values become part of element ids that Bootstrap looks up with querySelector.
export const idPart = (value: string) => value.replace(/[^\w-]/g, "_");

export { default as Tabs } from "./Tabs.vue";
export { default as TabsList } from "./TabsList.vue";
export { default as TabsTrigger } from "./TabsTrigger.vue";
export { default as TabsContent } from "./TabsContent.vue";
