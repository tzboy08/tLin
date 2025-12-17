export default [
    {
        url: '/auth/menus',
        method: 'get',
        data: {
            code: 200,
            data: [
                {
                    label: '首页',
                    icon: 'home',
                    path: '/',
                },
                {
                    label: 'Demo',
                    icon: 'component',
                    path: '/demo',
                    children: [
                        {
                            label: 'demo1',
                            icon: 'component',
                            path: '/demo/demo1',
                            component: '/demo/demo1/index',
                        },
                        {
                            label: 'Page',
                            icon: 'component',
                            path: '/demo/Page',
                            component: '/demo/Page/index',
                        },
                        {
                            label: 'TablePage222',
                            icon: 'component',
                            path: '/demo/TablePage',
                            component: '/demo/TablePage/index',
                        },
                    ],
                },
                {
                    label: '系统管理',
                    icon: 'settings',
                    path: '/system',
                    children: [
                        {
                            label: '用户管理',
                            icon: 'user',
                            path: '/system/user',
                            component: '/system/user/index',
                        },
                        {
                            label: '角色管理',
                            icon: 'user',
                            path: '/system/role',
                            component: '/system/role/index',
                        },
                        {
                            label: '菜单管理',
                            icon: 'user',
                            path: '/system/menu',
                            component: '/system/menu/index',
                        },
                    ],
                },
                {
                    label: '关于',
                    icon: 'air-vent',
                    path: '/about',
                },
            ],
        },
    },
];
