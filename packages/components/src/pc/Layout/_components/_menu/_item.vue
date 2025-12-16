<template>
    <div class="menu-item" :isOpen="isOpen" :activeStatus="activeStatus" :style="{
        paddingLeft: (10 + level * 20) + 'px',
    }" @click="handleMenuItem">
        <div class="icon" v-if="menu.icon">
            <Icon :name="menu.icon"/>
        </div>
        <div class="label">{{ menu.label }}</div>
        <div class="more">
            <Icon name="chevron-down" v-if="menu.children && menu.children.length>0"/>
        </div>
    </div>
    <div class="menu-item-children" :isOpen="isOpen" v-if="menu.children && menu.children.length>0">
        <template v-for="_menu in menu.children" :key="_menu.path">
            <Menu-Item v-bind="$props" :menu="_menu" :level="level+1"/>
        </template>
    </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { Icon } from "@tlin/components/common";
import { MenuItemType } from "../../type";
import { computed } from "vue";

defineOptions({
    name: 'Menu-Item',
});

const router = useRouter();

const props = withDefaults(defineProps<{ 
    menu: MenuItemType,
    level?: number,
    openKeys?: Set<string>,
    activeKeys?: Array<string>
}>(),{
    level: 0,
    menu: ()=>({
        label: '默认菜单',
        path: '',
    }),
})

const isOpen = computed(()=>{
    return props.openKeys?.has(props.menu.path)
})

// 激活状态: 0: 未激活 1: 激活 2: 激活且是当前激活项
const activeStatus = computed(()=>{
    if( !props.activeKeys ) return 3;
    if( !props.activeKeys.includes(props.menu.path) ) return 0;
    
    if( props.activeKeys[props.activeKeys.length-1] === props.menu.path ) return 2;

    return 1;
})

const handleMenuItem = ()=>{
    const { menu } = props
    if( menu.children && menu.children.length>0){
        if( isOpen.value ){
            props.openKeys?.delete(menu.path)
        }else{
            props.openKeys?.add(menu.path)
        }
    }else{
        router.push(menu.path);
    }
}
</script>


<style lang="scss" scoped>
.menu-item{
    display: flex;
    align-items: center;
    padding: 0 10px;
    margin: 2px 0px;
    height: 40px;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    &[isOpen=true]{
        > .more{
            transform: rotate(180deg);
        }
        
    }
    &[activeStatus="1"]{
        color: rgb(var(--menu-item-active-color), 1);
    }
    &[activeStatus="2"]{
        background-color: rgb(var(--menu-item-active-color), 0.1);
        color: rgb(var(--menu-item-active-color), 1);
    }
    + .menu-item-children{
        height: 0px;
        transition: all 0.2s ease-in-out;
        overflow: hidden;
        &[isOpen=true]{
            height: fit-content;
        }
    }
    > .icon{
        margin-right: 8px;
        font-size: 16px;
        transition: all 0.2s ease-in-out;
    }
    > .label{
        flex: 1;
        overflow: hidden;
    }
    > .more{
        font-size: 20px;
        transition: all 0.2s ease-in-out;
    }
    &:hover{
        background-color: #f0f0f0;
        .icon{
            transform: scale(1.05);
        }
    }
}   
</style>