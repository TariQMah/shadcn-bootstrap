<!-- Empty, it shows the default chevron (from CSS, mirrored in RTL); put an icon in the slot to replace it. -->
<template>
  <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" class="breadcrumb-divider"><slot /></li>
</template>
