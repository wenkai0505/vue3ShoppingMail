import { defineStore } from "pinia";
import { ref } from "vue";
import { getHomeBannerApi } from "@/apis/home";
import type { BannerListType } from "@/utils/type";

export const useBannerStore = defineStore("banner", () => {
    const banners = ref<BannerListType[]>([]);

    const getBanner = async () => {
        const res = await getHomeBannerApi();
        banners.value = res.data.result;
    };

    return {
        banners,
        getBanner,
    };
});
