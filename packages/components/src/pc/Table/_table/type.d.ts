/* eslint-disable @typescript-eslint/no-explicit-any */

// 表格列配置
export type TableColumnType = {
    field: string;
    label?: string;
    // 是否显示省略号
    ellipsis?: boolean;
    // 是否在显示省略号时显示文本提示
    tooltip?: boolean | Record<string, any>;
    children?: TableColumnType[];
    format?: (data: any) => string;
    render?:(data: { record: Record<string, any>; column: TableColumnType; rowIndex: number; }) => VNodeChild
}

export type TableOptionsType = {
    columns: TableColumnType[];
}