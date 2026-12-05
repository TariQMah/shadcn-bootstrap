import { computed, inject, type ComputedRef, type InjectionKey } from "vue";

export type Direction = "ltr" | "rtl";

export const directionKey: InjectionKey<ComputedRef<Direction>> = Symbol("direction");

/** The direction set by the nearest DirectionProvider, or "ltr". */
export function useDirection(): ComputedRef<Direction> {
  return inject(directionKey, computed(() => "ltr" as const));
}

export { default as DirectionProvider } from "./DirectionProvider.vue";
