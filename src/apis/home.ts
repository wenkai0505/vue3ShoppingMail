import http from "@/utils/http";

//取得首頁頁分類選單
export const getHomeCategoryApi = () => {
    return http({
        method: "get",
        url: "/home/category/head",
    });
};

//取得輪播圖
export const getHomeBannerApi = () => {
    return http({
        method: "get",
        url: "/home/banner",
    });
};

//取得熱門商品
export const getHotGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/hot",
    });
};

//取得最新商品
export const getNewGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/new",
    });
};

//取得商品列表
export const getProductGoodsApi = () => {
    return http({
        method: "get",
        url: "/home/goods",
    });
};
