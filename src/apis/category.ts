import http from "@/utils/http";

/** 
@describe:獲取二級分類
*/
export const getCategoryApi = (id: string) => {
    return http({
        method: "get",
        url: "/category",
        params: {
            id,
        },
    });
};

/** 
@describe:獲取二級分類詳情
*/
export const getCategoryFilterApi = (id: string) => {
    return http({
        method: "get",
        url: "/category/sub/filter",
        params: {
            id,
        },
    });
};

/** 
@describe:獲取二級分類列表數據
@data{
    categoryId:1005000,
    page: 1, 
    pageSize: 10,
    sortField: 'publishTime'|'orderNum' |'evaluateNum',
}
*/
export const getSubCategoryGoodsApi = (data: any) => {
    return http({
        method: "post",
        url: "/category/goods/temporary",
        data,
    });
};
