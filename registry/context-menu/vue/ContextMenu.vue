<!-- The hidden 0x0 toggle is what Bootstrap's menu.js opens the menu from;
     ContextMenuTrigger moves it to the pointer and clicks it. -->
<template>
  <div data-slot="context-menu" class="context-menu">
    <button
      type="button"
      class="context-menu-anchor"
      data-bs-toggle="menu"
      aria-haspopup="menu"
      aria-expanded="false"
      aria-label="Open context menu"
      tabindex="-1"
    />
    <slot />
  </div>
</template>
