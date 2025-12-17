import request from '#/api/request';

export const getDemotablePageList = () => {
    return request.get('/demo/tablePage');
};
