<!-- Bootstrap's menu.js opens the menu 8px below, 4px towards the start (shadcn's offsets). -->
<template>
  <button
    type="button"
    data-slot="menubar-trigger"
    data-bs-toggle="menu"
    data-bs-offset="-4,8"
    aria-haspopup="menu"
    aria-expanded="false"
    class="menubar-trigger"
  >
    <slot />
  </button>
</template>
