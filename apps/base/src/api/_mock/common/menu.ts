export default [
    {
        url: "/auth/menus",
        method: "get",
        data: [
            {
                label: "首页",
                icon: "home",
                path: "/",
            },
            {
                label: "Demo",
                icon: "component",
                path: "/demo",
                children:[
                    {
                        label: "demo1",
                        icon: "component",
                        path: "/demo/demo1",
                        component: "/demo/demo1/index"
                    },{
                        label: "Page",
                        icon: "component",
                        path: "/demo/Page",
                        component: "/demo/Page/index"
                    },{
                        label: "TablePage",
                        icon: "component",
                        path: "/demo/TablePage",
                        component: "/demo/TablePage/index"
                    }
                ],
            },
            {
                label: "组件",
                icon: "component",
                path: "/component",
            },
            {
                label: "关于",
                icon: "air-vent",
                path: "/about",
            }
        ]
    }
]