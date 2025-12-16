<template>
    <Page>
        <Table :options="options">
            <template #toolbar-actions>
                <a-button type="primary">新增</a-button>
            </template>
        </Table>
    </Page>
</template>
<script lang="ts" setup>
import { Page, Table } from '@tlin/components/pc';
import { ref } from 'vue';

const options = ref({
    search: {
        request: (params: Record<string, string>) => {
            console.log(params);
        },
        items: [
            {
                label: '序号',
                field: 'index',
                component: 'a-input',
                rules: [{ required: true, message: '请输入序号', trigger: 'blur' }],
            },
            {
                label: '姓名',
                field: 'name',
                component: 'a-select',
            },
        ],
    },
    columns: [
        {
            label: '序号',
            field: 'index',
        },
        {
            label: '姓名',
            field: 'name',
        },
        {
            label: '年龄',
            field: 'age',
        },
        {
            label: '性别',
            field: 'sex',
        },
        {
            label: '创建时间',
            field: 'createTime',
        },
        {
            label: '操作',
            field: 'actions',
            render: () => {
                return '操作';
            },
        },
    ],
});
</script>
