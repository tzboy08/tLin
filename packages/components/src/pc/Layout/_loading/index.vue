<template>
    <div class="loading">
        <div class="bg"></div>
        <img :src="LoadingImg" />
    </div>
</template>

<script lang="ts" setup>
import LoadingImg from "./loading.gif";

</script>

<style lang="scss" scoped>
.loading {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    > .bg{
        position: absolute;
        left: 0px;
        top: 0px;
        z-index: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.1);
        filter: blur(5px);
    }
    img{
        position: relative;
        z-index: 1;
        width: 300px;
    }
}
</style>