import MockJs from "mockjs"
import { MockConfigItemType } from "./type"

export const initMockDatas = (enabeld:boolean, datas:MockConfigItemType[]) => {
  if( !enabeld ) return false;
  datas.forEach((item) => {
    MockJs.mock(item.url, item.method, item.data)
  })
}