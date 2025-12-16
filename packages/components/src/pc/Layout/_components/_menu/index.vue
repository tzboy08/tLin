<template>
    <div class="layout-menu">
        <template v-for="menu in data" :key="menu.path">
            <Item :menu="menu" :openKeys="openKeys" :activeKeys="activeKeys" />
        </template>
    </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import Item from "./_item.vue";
import { MenuItemType } from "../../type";

withDefaults(defineProps<{
    data?: Array<MenuItemType>,
    activeKeys?: Array<string>,
}>(),{
    data: () => []
})

const openKeys = ref<Set<string>>(new Set());
</script>


<style lang="scss" scoped>
.layout-menu{
    padding: 10px;
}   
</style>