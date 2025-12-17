<template>
    <div class="tlin-table-table">
        <a-table :columns="TBcolumns" :data="data"></a-table>
    </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { TableOptionsType } from './type';
import { TableColumnData } from '@arco-design/web-vue';
import formatColumns from './_format/columns';

const props = withDefaults(
    defineProps<{
        options: TableOptionsType;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data: any[];
    }>(),
    {}
);

// 表格本身的列配置
const TBcolumns = ref<TableColumnData>([]);

const init = () => {
    TBcolumns.value = formatColumns(props.options.columns);
};

onMounted(() => {
    init();
});
</script>

<style lang="scss" scoped>
.tlin-table-table {
    box-sizing: border-box;
    height: 100%;
}
</style>
