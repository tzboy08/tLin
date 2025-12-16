<script setup lang="ts">
import { RouterView } from 'vue-router'

// stores
import { useMenuStore } from '@tlin/stores/menu';
// api
import { getMenus } from '#/api/common/index';
import { onBeforeMount } from 'vue';
import { useRouter } from 'vue-router';

const views = import.meta.glob('./views/**/*.vue');

const router = useRouter()
const menuStore = useMenuStore()

const initMenus = async ()=>{
    const { data } = await getMenus();
    menuStore.setMenus(data);

    menuStore.setupRouter(router, views);
}

onBeforeMount(async ()=>{
    await initMenus();
})
</script>

<template>
  <RouterView />
</template>

<style>
</style>
