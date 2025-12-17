<template>
    <a-drawer
        v-bind="{
            ...props,
            ...$attrs,
        }"
    >
        <slot></slot>
    </a-drawer>
</template>

<script lang="ts" setup>
import type { DrawerProps } from './type';

const props = withDefaults(defineProps<DrawerProps>(), {
    unmountOnClose: true,
    popupContainer: () => document.body,
});
</script>
