/* eslint-disable @typescript-eslint/no-explicit-any */
import { FormItemType } from '../../Form/type';

// 表格 搜索表单配置
export type TableSearchType = {
    request: (params: Record<string, any>) => Promise<any>;
    items: FormItemType[];
};

// 表格 搜索表单配置
export type TableSearchPropsType = TableSearchType;
