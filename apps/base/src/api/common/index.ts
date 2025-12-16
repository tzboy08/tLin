import request from "../request";

export const getMenus = ()=>{
    return request.get("/auth/menus");
}