<!--
  A row of menu buttons, not an ARIA menubar: Tab moves between the triggers, and arrow
  keys work inside an open menu (Bootstrap's menu.js). No role="menubar", which would
  promise arrow-key focus between triggers.
-->
<template>
  <div data-slot="menubar" class="menubar"><slot /></div>
</template>
