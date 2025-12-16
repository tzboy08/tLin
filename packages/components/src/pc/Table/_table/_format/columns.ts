import { TableColumnData } from "@arco-design/web-vue";
import { TableColumnType } from "../type";

const formatColumns = (columns: TableColumnType[]):TableColumnData => {
    const format = (_list:TableColumnType[]):TableColumnData[] => {
        return _list.map(item => {
            const { children, ...rest } = item;
            return {
                ...rest,
                title: item.label,
                dataIndex: item.field,
                children: children ? format(children) : undefined
            }
        })
    }
    return format(columns);
}

export default formatColumns;