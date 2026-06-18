import http from "@/utils/http";

/** 
@describe:用戶登入
*/

export const loginApi = (data: any) => {
    return http({
        method: "post",
        url: "/login",
        data,
    });
};
