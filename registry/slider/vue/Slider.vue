<script setup lang="ts">
// A single-thumb slider on a native range input. Attributes such as id, name,
// disabled and aria-label go to the <input>; class and style stay on the wrapper.
import { computed, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

// v-model for a controlled slider, or default-value for an uncontrolled one.
const props = withDefaults(defineProps<{ defaultValue?: number; min?: number; max?: number; step?: number }>(), {
  min: 0,
  max: 100,
  step: 1,
});
const model = defineModel<number>();
if (model.value === undefined) model.value = props.defaultValue ?? props.min;
const fill = computed(() => (props.max > props.min ? ((model.value ?? props.min) - props.min) / (props.max - props.min) : 0));

const attrs = useAttrs();
const inputAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <div data-slot="slider" :class="['form-range', attrs.class]" :style="[{ '--bs-range-fill': fill }, attrs.style as any]">
    <input
      v-model.number="model"
      v-bind="inputAttrs"
      type="range"
      class="form-range-input"
      :min="props.min"
      :max="props.max"
      :step="props.step"
    >
  </div>
</template>
