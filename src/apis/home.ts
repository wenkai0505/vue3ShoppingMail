import http from "@/utils/http";

/** 
@describe:獲取首頁分類選單
*/
export const getHomeCategoryApi = () => {
    return http({
        method: "get",
        url: "/home/category/head",
    });
};

/** 
@describe:獲取首頁輪播圖
*/
export const getHomeBannerApi = () => {
    return http({
        method: "get",
        url: "/home/banner",
    });
};

/** 
@describe:獲取熱門商品
*/
export const getHotGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/hot",
    });
};

/** 
@describe:獲取最新商品
*/
export const getNewGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/new",
    });
};

/** 
@describe:獲取商品列表
*/
export const getProductGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/goods",
    });
};
