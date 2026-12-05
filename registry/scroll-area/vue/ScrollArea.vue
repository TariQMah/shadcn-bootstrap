<!-- Native scrolling with a thin, themed scrollbar. Focusable so keyboard users can scroll it; pass tabindex="-1" to drop the tab stop.
     A tab stop needs a name: pass role="region" and an aria-label (e.g. aria-label="Tags"). -->
<template>
  <div data-slot="scroll-area" class="scroll-area" tabindex="0"><slot /></div>
</template>
