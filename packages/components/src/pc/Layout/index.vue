<template>
    <div class="tlin-layout w-screen h-screen">
        <Suspense>
            <MixLayout
                :menus="menuStore.getMenus()"
                :isCollapsed="menuStore.sliderCollapsed"
                :activeKeys="menuStore.activeKeys"
            >
                <div class="main-content">
                    <div class="tabs">
                        <MainTabs />
                    </div>
                    <div class="content">
                        {{ menuStore.keepAliveKeys }}
                        <!-- 主要内容 -->
                        <RouterView v-slot="{ Component, route }">
                            <template v-if="Component">
                                <!-- name="slide-right" -->
                                <!-- <Transition> -->
                                <div class="w-full h-full relative">
                                    <Suspense suspensible>
                                        <!-- 主要内容 -->
                                        <KeepAlive :include="menuStore.keepAliveKeys">
                                            <component :is="Component" :key="route.fullPath"></component>
                                        </KeepAlive>
                                    </Suspense>
                                </div>
                                <!-- </Transition> -->
                            </template>
                        </RouterView>
                    </div>
                </div>
            </MixLayout>

            <!-- 加载中状态 -->
            <template #fallback>
                <Loading />
            </template>
        </Suspense>
    </div>
</template>

<script lang="ts" setup>
import MixLayout from './_mode/mix/index.vue';
import MainTabs from './_components/mainTabs/index.vue';
import Loading from './_loading/index.vue';

import { useMenuStore } from '@tlin/stores/menu';

const menuStore = useMenuStore();
</script>

<style lang="scss" scoped>
.tlin-layout {
    .main-content {
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow: auto;
        height: 100%;
        > .tabs {
        }
        > .content {
            flex: 1;
        }
    }
}
</style>
