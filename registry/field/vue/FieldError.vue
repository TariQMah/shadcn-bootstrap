<script setup lang="ts">
import { computed, useSlots } from "vue";

// Messages to list, e.g. from a form library. Ignored when the slot has content.
const props = defineProps<{ errors?: Array<{ message?: string } | undefined> }>();
const slots = useSlots();
const messages = computed(() => [...new Set((props.errors ?? []).map((e) => e?.message).filter(Boolean))] as string[]);
</script>

<template>
  <div v-if="slots.default || messages.length" role="alert" data-slot="field-error" class="field-error">
    <slot>
      <template v-if="messages.length === 1">{{ messages[0] }}</template>
      <ul v-else>
        <li v-for="m in messages" :key="m">{{ m }}</li>
      </ul>
    </slot>
  </div>
</template>
