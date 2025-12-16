<template>
    <div class="tlin-table">
        <div class="header">
            <TLintSearch />
        </div>
        <div class="content">
            <TLintTable :options="options.table" />
        </div>
    </div>
</template>

<script lang="ts" setup>
import TLintTable from "./_table/index.vue";
import TLintSearch from "./_search/index.vue";
import { TableProps } from "./type";

const props = withDefaults(defineProps<TableProps>(),{

});
</script>

<style lang="scss" scoped>
.tlin-table{
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 20px;
    .content{
        flex: 1;
        overflow: hidden;
    }
}
</style>