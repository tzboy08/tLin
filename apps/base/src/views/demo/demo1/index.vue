<template>
    demo1<button @click="()=>loadMenus()">menu api</button>
</template>
<script lang="ts" setup>
import { getMenus } from '#/api/common/index';

const loadMenus = async ()=>{
    const apiRes = await getMenus();
    console.log("apiRes:",apiRes);
}
</script>