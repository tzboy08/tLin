<template>
    <Page>
        <Table :options="options">
            <template #toolbar-actions>
                <a-button type="primary" @click="() => (visible = true)">新增</a-button>
            </template>
        </Table>

        <a-drawer v-model:visible="visible"> drawer </a-drawer>
    </Page>
</template>
<script lang="ts" setup>
import { Page, Table } from '@tlin/components/pc';
import { getDemotablePageList } from '#/api/common/demo/index';
import { ref } from 'vue';

const options = ref({
    search: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        request: async (params: Record<string, any>) => {
            const { data } = await getDemotablePageList();
            return data;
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
            type: 'index',
        },
        {
            label: '姓名',
            field: 'trueName',
        },
        {
            label: '昵称',
            field: 'nickName',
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

const visible = ref(false);
</script>
