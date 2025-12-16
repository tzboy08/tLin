import { defineStore } from 'pinia'
import { computed, defineAsyncComponent, Ref, ref, watch } from 'vue'
import { Router, RouteRecordRaw, useRouter } from "vue-router"

export type MenuItemType = {
    label: string;
    path: string;
    icon?: string;
    component?: string;
    children?: MenuItemType[];
}
export type MenuMapItemType = Omit<MenuItemType,'children'> & {
    parentPath: string;
}

export type MenuStoreType = {
    getMenus: () => MenuItemType[];
    setMenus: (menus: MenuItemType[]) => void;
    getActiveMenus: () => MenuMapItemType[];
    readonly activeKeys: Ref<string[]>;
    sliderCollapsed: Ref<boolean>;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setupRouter: (router:Router,views:Record<string, any>) => void;
}

// 默认基础路径
const DEFAULT_BASE_PATH = '/'

// 菜单列表
const menusMap = new Map<string, MenuMapItemType>();

export const useMenuStore = defineStore('menu', ():MenuStoreType=>{

    const router = useRouter()

    // 右侧菜单是否收起
    const sliderCollapsed = ref(false);

    // 菜单列表
    const menuList = ref<MenuItemType[]>([])

    // 激活的菜单路径
    const activeMenus = ref<MenuMapItemType[]>([])
    const activeKeys = computed(() => activeMenus.value.map(item => item.path))

    // 获取菜单列表
    const getMenus = () => menuList.value
    
    // 设置菜单列表
    const setMenus = (menus: MenuItemType[]) => {
        menuList.value = menus

        menusMap.clear();
        initMenusMap(menuList.value)
    }

    // 初始化菜单Map
    const initMenusMap = (menus: MenuItemType[],parentPath=DEFAULT_BASE_PATH) => {
        menus.forEach((item) => {
            menusMap.set(item.path, { ...item,parentPath })
            if (item.children) {
                initMenusMap(item.children,item.path)
            }
        })
    }

    // 路由初始化
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const setupRouter = (router:Router, views:Record<string, any>) => {
        const root = router.getRoutes().find(item => item.path === DEFAULT_BASE_PATH);
        if( !root ) return false;
        menusMap.forEach((menu) => {
            if( menu.path ) {
                const _route = {
                    path: menu.path,
                    name: menu.path,
                } as RouteRecordRaw
                if( menu.component ){
                    _route.component = views[`./views${menu.component}.vue`];
                }
                router.addRoute(root.name||'', _route)
            }
        });
        router.replace(router.currentRoute.value.fullPath)
    }

    // 菜单激活项
    const getParentsByCurrent = (current:MenuMapItemType|undefined) => {
        const paths:MenuMapItemType[] = [];
        if( !current ) return paths;

        // 最大深度
        const MAX_DEPTH = 10;
        let current_depth = 0;
        let _current:MenuMapItemType|undefined = JSON.parse(JSON.stringify(current));
        while (_current && current_depth < MAX_DEPTH) {
            paths.unshift(_current);
            if( _current.parentPath === DEFAULT_BASE_PATH ) break;

            _current = menusMap.get(_current.parentPath);
            current_depth++;
        }
        return paths;
    }

    watch([
        () => router.currentRoute.value.path,
        () => menuList.value
    ], ([path]) => {
        activeMenus.value = getParentsByCurrent(menusMap.get(path));
    },{
        immediate: true
    })

    return {
        getMenus,
        setMenus,
        activeKeys,

        getActiveMenus:()=> activeMenus.value,

        // 右侧菜单是否收起
        sliderCollapsed,

        // 路由初始化
        setupRouter,
    }
})