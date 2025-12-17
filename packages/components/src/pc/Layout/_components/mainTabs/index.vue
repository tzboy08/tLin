<template>
    <div class="layout-main-tabs">
        <a-tabs
            :active-key="activeKey"
            :editable="true"
            @tab-click="handleTab"
            @delete="handleRemove"
            type="card-gutter"
            hide-content
            auto-switch
        >
            <a-tab-pane
                :key="item.path"
                :title="item.label"
                v-for="item in menuStore.keepAliveValues"
                :closable="true"
            ></a-tab-pane>
        </a-tabs>
    </div>
</template>

<script setup lang="ts">
import { useMenuStore } from '@tlin/stores/menu';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const menuStore = useMenuStore();

const activeKey = computed(() => {
    return router.currentRoute.value.path;
});

const handleTab = (key: string) => {
    router.push(key);
};

const handleRemove = (key: string) => {
    menuStore.removeKeepAlive(key);
};
</script>

<style lang="scss" scoped>
.layout-main-tabs {
    height: 38px;
    display: flex;
    align-items: center;
    padding: 0 10px;
    border-bottom: 1px solid #e5e5e5;

    :deep(.arco-tabs) {
        .arco-tabs-nav::before {
            background-color: transparent;
        }
    }
}
</style>
