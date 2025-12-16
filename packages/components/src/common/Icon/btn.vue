<template>
    <div class="icon-btn">
        <Icon v-bind="props"/>
    </div>
</template>

<script lang="ts" setup>
import Icon from "./index.vue";
import { IconProps } from "./type";

const props = withDefaults(defineProps<IconProps>(),{})
</script>

<style lang="scss" scoped>
.icon-btn{
    padding: 10px;
    cursor: pointer;
    font-size: 18px;
    &:hover{
        background-color: #eee;
        border-radius: 5px;
    }
}
</style>