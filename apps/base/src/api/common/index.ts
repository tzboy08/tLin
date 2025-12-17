import request from '#/api/request';

export const getMenus = () => {
    return request.get('/auth/menus');
};
