<template>
    <div class="tlin-table">
        <div class="header">
            <TLintSearch v-bind="options.search" @search="handleSearch" />
        </div>
        <div class="content">
            <div class="table-content">
                <div class="toolbar">
                    <div class="toolbar-actions">
                        <slot name="toolbar-actions"></slot>
                    </div>
                    <div class="toolbar-settings">
                        <slot name="before-settings"></slot>
                        <ToolbarSettings />
                    </div>
                </div>
                <TLintTable :options="options" :data="dataList" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import TLintTable from './_table/index.vue';
import TLintSearch from './_search/index.vue';
import ToolbarSettings from './_toolbar-settings/index.vue';
import { TablePropsType } from './type';
import { onMounted, ref } from 'vue';

const props = withDefaults(
    defineProps<{
        options: TablePropsType;
    }>(),
    {}
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const dataList = ref<any>([]);

const handleSearch = async () => {
    if (!props.options.search.request) {
        return;
    }

    const response = await props.options.search.request({});

    if (Array.isArray(response)) {
        dataList.value = response;
    } else {
        // 分页的情况
        dataList.value = response.rows;
    }
};

onMounted(() => {
    handleSearch();
});
</script>

<style lang="scss" scoped>
.tlin-table {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 20px;
    .content {
        flex: 1;

        > .table-content {
            flex: 1;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            gap: 10px;

            background-color: var(--content-bg-color, #fff);
            padding: var(--content-padding);
            box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.1);
            > .toolbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                .toolbar-settings {
                    display: flex;
                    align-items: center;
                    gap: 2px;
                }
            }
        }
    }
}
</style>
