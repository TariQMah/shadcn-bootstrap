<script setup lang="ts">
import { Fragment, onBeforeUnmount, onMounted, ref, watch, type VNode } from "vue";
import type { OtpInput } from "bootstrap";
import { otpTypes, type InputOTPPattern } from ".";
import InputOTPGroup from "./InputOTPGroup.vue";
import InputOTPSlot from "./InputOTPSlot.vue";

// One real <input> (forms, password managers and SMS autofill work as usual). Bootstrap's OtpInput
// plugin draws the slots over it, so InputOTPGroup / InputOTPSlot / InputOTPSeparator only describe
// the layout: InputOTP turns them into data-bs-groups. Attributes (id, name, required, disabled,
// aria-*) go to the <input>.
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    maxLength: number;
    defaultValue?: string;
    /** Allowed characters: REGEXP_ONLY_DIGITS (default), REGEXP_ONLY_CHARS or REGEXP_ONLY_DIGITS_AND_CHARS. */
    pattern?: InputOTPPattern;
    /** Show • instead of the characters. */
    mask?: boolean;
    size?: "sm" | "default" | "lg";
    containerClass?: string;
  }>(),
  { size: "default" },
);
const emit = defineEmits<{ complete: [value: string] }>();
const model = defineModel<string>();
const slots = defineSlots<{ default?: () => VNode[] }>();

const root = ref<HTMLElement>();
let instance: OtpInput | null = null;
let unmounted = false;

const flatten = (nodes: VNode[]): VNode[] =>
  nodes.flatMap((node) => (node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node]));

/** One group size per <InputOTPGroup>, read during render. */
function layout() {
  const groups: number[] = [];
  let invalid = false;
  for (const group of flatten(slots.default?.() ?? [])) {
    if (group.type !== InputOTPGroup) continue;
    const inner = (group.children as { default?: () => VNode[] } | null)?.default?.() ?? [];
    const cells = flatten(inner).filter((cell) => cell.type === InputOTPSlot);
    if (cells.some((cell) => [true, "", "true"].includes(cell.props?.["aria-invalid"]))) invalid = true;
    groups.push(cells.length);
  }
  return { groups: groups.length > 1 ? JSON.stringify(groups) : undefined, invalid: invalid || undefined };
}

// The last value the plugin reported, so typing doesn't loop back into setValue().
let typed: string | undefined;
function onInput(event: Event) {
  typed = (event as Event & { value: string }).value;
  model.value = typed;
}
function onComplete(event: Event) {
  emit("complete", (event as Event & { value: string }).value);
}

// Bootstrap's JS is ESM and reads `document`, so it loads on the client, after mount.
onMounted(async () => {
  const el = root.value;
  if (!el) return;
  el.addEventListener("input.bs.otpInput", onInput);
  el.addEventListener("complete.bs.otpInput", onComplete);
  const { OtpInput } = await import("bootstrap");
  if (!unmounted) instance = OtpInput.getOrCreateInstance(el);
});
onBeforeUnmount(() => {
  unmounted = true;
  root.value?.removeEventListener("input.bs.otpInput", onInput);
  root.value?.removeEventListener("complete.bs.otpInput", onComplete);
  instance?.dispose();
});

// v-model: hand outside changes to the plugin, which filters them and redraws the slots.
watch(
  model,
  (value) => {
    if (value !== undefined && value !== typed) instance?.setValue(value);
  },
  { flush: "post" },
);
</script>

<template>
  <div
    ref="root"
    data-slot="input-otp"
    data-bs-otp=""
    :data-bs-groups="layout().groups"
    :data-bs-type="props.pattern ? otpTypes[props.pattern] : undefined"
    :data-bs-mask="props.mask ? 'true' : undefined"
    :class="['otp', props.size !== 'default' && `otp-${props.size}`, props.containerClass]"
  >
    <input
      type="text"
      class="otp-input"
      :maxlength="props.maxLength"
      autocomplete="one-time-code"
      :value="model ?? props.defaultValue"
      :aria-invalid="layout().invalid"
      v-bind="$attrs"
    >
  </div>
</template>
