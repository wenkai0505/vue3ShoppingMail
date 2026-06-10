import http from "@/utils/http";

export const getCategoryApi = (id: string) => {
    return http({
        method: "get",
        url: "/category",
        params: {
            id,
        },
    });
};
