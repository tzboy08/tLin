<template>
    <div
        class="icon-btn"
        :style="{
            borderRadius: props.radius,
            fontSize: props.fontSize,
        }"
    >
        <Icon v-bind="props" />
    </div>
</template>

<script lang="ts" setup>
import Icon from './index.vue';
import { IconProps } from './type';

const props = withDefaults(
    defineProps<
        Omit<IconProps, 'size'> & {
            fontSize?: string;
            radius?: string;
        }
    >(),
    {
        fontSize: '16px',
        radius: '5px',
    }
);
</script>

<style lang="scss" scoped>
.icon-btn {
    padding: 8px;
    cursor: pointer;
    font-size: 18px;
    &:hover {
        background-color: #f7f7f7;
        box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.1);
        border-radius: 5px;
        color: rgb(var(--primary-6));
    }
}
</style>
