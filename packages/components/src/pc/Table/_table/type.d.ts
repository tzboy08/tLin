// 表格列配置
export type TableColumnType = {
    key: string;
    label?: string;
    children?: TableColumnType[];
}

export type TableOptionsType = {
    columns: TableColumnType[];
}