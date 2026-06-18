import http from "@/utils/http";
/** 
@describe:獲取商品詳情
*/
export const getGoodsDetailApi = (id: string) => {
    return http({
        method: "get",
        url: "/goods",
        params: {
            id,
        },
    });
};

//獲取熱門商品詳情
//id: 商品id
//type: 1:24小時熱榜，2:周熱榜
//limit:獲取個數
export const getHotGoodsApi = ({ id, type, limit = 3 }: any) => {
    return http.get("/goods/hot", {
        params: {
            id,
            type,
            limit,
        },
    });
};
