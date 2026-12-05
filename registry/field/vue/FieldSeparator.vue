<template>
  <div data-slot="field-separator" role="separator" class="field-separator">
    <span v-if="$slots.default"><slot /></span>
  </div>
</template>
