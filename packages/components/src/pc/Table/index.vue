<template>
    <div class="tlin-table">
        <div class="header">
            <TLintSearch v-bind="options.search" />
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
                <TLintTable :options="options" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import TLintTable from './_table/index.vue';
import TLintSearch from './_search/index.vue';
import ToolbarSettings from './_toolbar-settings/index.vue';
import { TablePropsType } from './type';

withDefaults(
    defineProps<{
        options: TablePropsType;
    }>(),
    {}
);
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
