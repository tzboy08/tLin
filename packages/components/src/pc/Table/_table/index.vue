<template>
    <div class="tlin-table-table">
        <a-table :columns="TBcolumns"></a-table>
    </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { TableOptionsType } from './type';
import { TableColumnData } from '@arco-design/web-vue';
import formatColumns from './_format/columns';

const props = withDefaults(defineProps<{
    options: TableOptionsType
}>(), {
})

// 表格本身的列配置
const TBcolumns = ref<TableColumnData>([]);

const init = ()=>{
    TBcolumns.value = formatColumns(props.options.columns);
}

onMounted(()=>{
    init();
})

</script>

<style lang="scss" scoped>
.tlin-table-table{
    background-color: var(--content-bg-color, #fff);
    padding: var(--content-padding);
    box-sizing: border-box;
    height: 100%;
}
</style>