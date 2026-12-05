export { default as AspectRatio } from "./AspectRatio.vue";

// Ratios with a Bootstrap utility class; any other ratio sets --bs-ratio inline.
const ratioClasses: [number, string][] = [
  [1, "ratio-1x1"],
  [4 / 3, "ratio-4x3"],
  [16 / 9, "ratio-16x9"],
  [21 / 9, "ratio-21x9"],
];

export function aspectRatioClass(ratio: number) {
  return ratioClasses.find(([value]) => Math.abs(value - ratio) < 0.001)?.[1];
}
