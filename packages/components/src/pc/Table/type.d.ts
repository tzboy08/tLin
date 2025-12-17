import { TableOptionsType } from './_table/type';
import { TableSearchPropsType } from './_search/type';

export type TablePropsType = TableOptionsType & {
    search: TableSearchPropsType;
};
