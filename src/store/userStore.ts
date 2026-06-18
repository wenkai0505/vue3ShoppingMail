import { defineStore } from "pinia";
import { loginApi } from "@/apis/user";
import { ref, computed } from "vue";
import type { UserInfoType } from "@/utils/type";

export const useUserStore = defineStore("user", () => {
    const userInfo = ref<UserInfoType | null>(
        JSON.parse(localStorage.getItem("user") || "null"),
    );

    const isLogin = computed(() => {
        return !!userInfo.value?.token;
    });
    const getUserInfo = async (data: any) => {
        const res = await loginApi(data);
        userInfo.value = res.data.result;

        localStorage.setItem("user", JSON.stringify(userInfo.value));
    };

    const clearUser = () => {
        userInfo.value = null;
        localStorage.removeItem("user");
    };

    return {
        userInfo,
        isLogin,
        getUserInfo,
        clearUser,
    };
});
