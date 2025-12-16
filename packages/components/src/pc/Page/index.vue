<template>
  <div class="tlin-page w-full h-full relative">
    <slot/>
  </div>
</template>

<script lang="ts" setup></script>


<style lang="scss" scoped>
.tlin-page{
  background-color: var(--page-bg-color, #f5f5f5);
  padding: var(--page-padding, '5px');
  box-sizing: border-box;
}
</style>