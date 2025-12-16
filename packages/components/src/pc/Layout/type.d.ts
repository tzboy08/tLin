export type MenuItemType = {
    label: string;
    path: string;
    icon?: string;
    children?: MenuItemType[];
}

export type LayoutMenuProps = {
    menus: MenuItemType[];
    isCollapsed: boolean;
    activeKeys: string[];
}

export type LayoutProps = {
    
} & LayoutMenuProps;