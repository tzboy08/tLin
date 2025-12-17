<template>
    <div class="tlin-layout mix w-full h-full">
        <LayoutHeader v-bind="props" />
        <div class="layout-content">
            <LayoutSlider v-bind="props" />
            <main class="layout-main">
                <slot></slot>
            </main>
        </div>
    </div>
</template>

<script lang="ts" setup>
import LayoutHeader from '../../_components/header/index.vue';
import LayoutSlider from '../../_components/slider/index.vue';
import { LayoutProps } from '../../type';

const props = withDefaults(defineProps<LayoutProps>(), {});
</script>

<style lang="scss" scoped>
.tlin-layout.mix {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .layout-content {
        display: flex;
        flex: 1;
        overflow: hidden;
        .layout-main {
            flex: 1;
            overflow: auto;
        }
    }
}
</style>
