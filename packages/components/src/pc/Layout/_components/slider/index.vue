<template>
    <div class="layout-slider" :collapsed="isCollapsed">
        <Menu :data="menus" :activeKeys="activeKeys" />
    </div>
</template>

<script setup lang="ts">
import { LayoutMenuProps } from '../../type';
import Menu from '../_menu/index.vue';

withDefaults(defineProps<LayoutMenuProps & {}>(), {});
</script>

<style lang="scss" scoped>
.layout-slider {
    width: var(--slider-width);
    border-right: 1px solid #f3f3f3;
    transition: all 0.2s ease-in-out;

    overflow: hidden;

    &[collapsed='true'] {
        width: 0px;
    }
}
</style>
