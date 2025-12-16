<template>
    <div class="layout-header">
        <!-- logo -->
        <Logo />
        
        <!-- content -->
        <div class="content">
            <div class="left">
                <CollapsedBtn />
                <Menu v-show="false" />
            </div>
            <div class="right">

            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import Logo from "../_logo/index.vue";
import Menu from "../_menu/index.vue";
import CollapsedBtn from "../_menu/_collapsedBtn.vue";
import { LayoutMenuProps } from "../../type";

defineProps<LayoutMenuProps&{}>()
</script>

<style lang="scss" scoped>
.layout-header {
    height: var(--header-height);
    border-bottom: 1px solid #e0e0e0;
    box-sizing: border-box;

    display: flex;
    align-items: center;
    justify-content: space-between;

    .content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 1;
        height: 100%;
        padding: 10px;
        box-sizing: border-box;

        .left {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            height: 100%;
        }

        .right {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            height: 100%;
        }
    }
}
</style>