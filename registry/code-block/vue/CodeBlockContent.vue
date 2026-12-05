<script setup lang="ts">
import { Comment, Fragment, Text, computed, useSlots, type VNode } from "vue";
import CodeBlockLine from "./CodeBlockLine.vue";

// Pass the text as `code` (split into lines when line-numbers is set), or CodeBlockLine children.
const props = withDefaults(defineProps<{ code?: string; wrap?: boolean; lineNumbers?: boolean; startLine?: number }>(), {
  wrap: false,
  lineNumbers: false,
  startLine: 1,
});

const slots = useSlots();
const lines = computed(() => (props.code === undefined ? [] : props.code.replace(/\n$/, "").split("\n")));
// The CodeBlockLine children in the slot (a v-for arrives as a Fragment).
const countLines = (nodes: VNode[]): number =>
  nodes.reduce(
    (count, node) =>
      count +
      (node.type === Fragment
        ? countLines(Array.isArray(node.children) ? (node.children as VNode[]) : [])
        : node.type === Comment || node.type === Text
          ? 0
          : 1),
    0,
  );
const style = computed(() => {
  if (!props.lineNumbers) return undefined;
  // Widen the gutter past 3 digits (the CSS default) so numbers like 1006 fit.
  const count = props.code === undefined ? countLines(slots.default?.() ?? []) : lines.value.length;
  const digits = String(props.startLine - 1 + count).length;
  return { counterReset: `line ${props.startLine - 1}`, ...(digits > 3 && { "--code-block-gutter": `${digits}ch` }) };
});
</script>

<template>
  <pre
    data-slot="code-block-content"
    :data-wrap="props.wrap || undefined"
    :data-numbered="props.lineNumbers || undefined"
    dir="ltr"
    tabindex="0"
    :style="style"
    :class="['code-block-content', { 'code-block-numbered': props.lineNumbers, 'code-block-wrap': props.wrap }]"
  ><code data-slot="code-block-code" class="code-block-code"><template v-if="props.code !== undefined && props.lineNumbers"><CodeBlockLine v-for="(line, index) in lines" :key="index">{{ line || "\n" }}</CodeBlockLine></template><template v-else-if="props.code !== undefined">{{ props.code }}</template><slot v-else /></code></pre>
</template>
