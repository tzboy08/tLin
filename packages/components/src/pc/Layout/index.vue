<template>
    <div class="hd-layout w-screen h-screen">
        <Suspense>
            <MixLayout 
                :menus="menuStore.getMenus()"
                :isCollapsed="menuStore.sliderCollapsed"
                :activeKeys="menuStore.activeKeys">
                <!-- 主要内容 -->
                <RouterView v-slot="{ Component,route }">
                    <template v-if="Component">
                        <Transition name="slide-left">
                            <KeepAlive :include="[]">
                                <div class="w-full h-full relative">
                                    <Suspense suspensible>
                                        <!-- 主要内容 -->
                                        <component :is="Component" :key="route.fullPath"></component>
                                    </Suspense>
                                </div>
                            </KeepAlive>
                        </Transition>
                    </template>
                    </RouterView>
            </MixLayout>
            
            <!-- 加载中状态 -->
            <template #fallback>
                <Loading />
            </template>
        </Suspense>
    </div>
</template>

<script lang="ts" setup>
import MixLayout from "./_mode/mix/index.vue";
import Loading from "./_loading/index.vue";

import { useMenuStore } from "@tlin/stores/menu";

const menuStore = useMenuStore();
</script>

<style lang="scss" scoped>
.hd-layout {
    --header-height: 50px;
    --slider-width: 224px;
}
</style>