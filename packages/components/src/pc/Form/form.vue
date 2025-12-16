<template>
    <a-form :model="formData" :layout="layout" auto-label-width>
        <!-- 前置插槽 -->
        <slot name="beforeLastItem"></slot>
        <template v-for="item in items" :key="item.field">
            <FormItem :field="item.field" :label="item.label">
                <component :is="item.component" v-model="formData[item.field]"></component>
            </FormItem>
        </template>
        <!-- 后置插槽 -->
        <slot name="afterLastItem"></slot>
    </a-form>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { FormItemType } from './type';
import FormItem from './formItem.vue';

withDefaults(
    defineProps<{
        layout?: 'inline' | 'horizontal' | 'vertical';
        items?: FormItemType[];
    }>(),
    {
        layout: 'horizontal',
    }
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const formData = ref<Record<string, any>>({});
</script>
