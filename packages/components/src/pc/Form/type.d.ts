// 查询表单单项配置
export type FormItemType = {
    label: string;
    field: string;
    component?: string | Component;
    rules?: FieldRule | FieldRule[];
    // 是否显示冒号
    showColon?: boolean;
    // 帮助文案
    help?: string;
    // 额外显示的文案
    extra?: string;
};
