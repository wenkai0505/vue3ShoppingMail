import { ref, onMounted, watch } from "vue";
import { getGoodsDetailApi, getHotGoodsApi } from "@/apis/goodsDetail";
import type { GoodsDetailType, HotGoodsListType } from "@/utils/type";
import { useRoute } from "vue-router";

export const useDetailGoods = () => {
    const route = useRoute();
    const activeImage = ref("");
    const selectedSpecs = ref<Record<string, string>>({});

    //獲取商品詳情
    const goodsDetail = ref<GoodsDetailType | null>(null);
    const getGoodsDetail = async () => {
        try {
            const res = await getGoodsDetailApi(route.params.id as string);
            goodsDetail.value = res.data.result;
            activeImage.value = res.data.result.mainPictures[0] ?? "";
            res.data.result.specs?.forEach(
                (spec: GoodsDetailType["specs"][number]) => {
                    selectedSpecs.value[spec.name] = spec.values[0]?.name ?? "";
                },
            );
        } catch (error) {
            console.log(error);
        }
    };

    //獲取熱門商品
    const relatedGoods = ref<HotGoodsListType[]>([]);
    const getHotGoods = async () => {
        try {
            const res = await getHotGoodsApi({
                id: route.params.id as string,
                type: 2,
                limit: 4,
            });
            relatedGoods.value = res.data.result;
        } catch (error) {
            console.log(error);
        }
    };

    //路由 變化時重新獲取商品詳情
    watch(
        () => {
            return route.params.id;
        },
        () => {
            getGoodsDetail();
            getHotGoods();
        },
    );

    onMounted(() => {
        getGoodsDetail();
        getHotGoods();
    });
    return {
        goodsDetail,
        activeImage,
        selectedSpecs,
        getGoodsDetail,
        getHotGoods,
        relatedGoods,
    };
};
