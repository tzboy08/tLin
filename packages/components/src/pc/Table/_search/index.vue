<template>
    <div class="tlin-table-search">
        <Form :items="items" layout="inline">
            <template #afterLastItem>
                <FormItem>
                    <a-button @click="() => handleSubmit()" type="primary">搜索</a-button>
                </FormItem>
            </template>
        </Form>
    </div>
</template>

<script lang="ts" setup>
import { Form, FormItem } from '@tlin/components/pc';
import { TableSearchType } from './type';

withDefaults(defineProps<TableSearchType>(), {});

const emit = defineEmits(['search']);

// 提交查询
const handleSubmit = () => {
    emit('search');
};
</script>

<style lang="scss" scoped>
.tlin-table-search {
    background-color: var(--content-bg-color, #fff);
    padding: var(--content-padding);
    border-radius: 5px;
    box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.1);
}
</style>
