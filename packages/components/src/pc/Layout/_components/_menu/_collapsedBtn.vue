<template>
    <div @click="()=> menuStore.sliderCollapsed = !menuStore.sliderCollapsed">
        <IconBtn name="panel-right-open" v-if="!menuStore.sliderCollapsed"/>
        <IconBtn name="panel-right-close" v-else />
    </div>
</template>

<script lang="ts" setup>
import { IconBtn } from "@tlin/components/common";
import { useMenuStore } from "@tlin/stores/menu";

const menuStore = useMenuStore();
</script>