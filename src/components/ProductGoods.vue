<template>
    <div class="productGoodsWrapper">
        <div
            class="goodsList"
            v-for="(goods, index) in productGoods"
            :key="goods.id"
        >
            <div class="title">{{ titleMap[index] }}</div>
            <div class="goodsItemBox">
                <GoodsItem
                    :item="item"
                    v-for="item in goods.goods"
                    :key="item.id"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getProductGoodsApi } from "@/apis/home";
import GoodsItem from "@/components/GoodsItem.vue";
import type { ProductGoodsListType } from "@/utils/type";

const productGoods = ref<ProductGoodsListType[]>([]);
const getProductGoods = async () => {
    const res = await getProductGoodsApi();
    productGoods.value = res.data.result;
};

const titleMap: Record<string, string> = {
    "0": "Home & Living",
    "1": "Gourmet Food",
    "2": "Apparel",
    "3": "Maternity & Baby",
};

onMounted(() => {
    getProductGoods();
});
</script>

<style scoped lang="scss">
.productGoodsWrapper {
    margin-top: 80px;
    .goodsList {
        @include box(100%, auto);
        .title {
            margin-top: 30px;
            font-size: 30px;
            @include box(100%, 50px);
            @include flex;
            margin-bottom: 20px;
        }
        .goodsItemBox {
            @include box(100%, auto);
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
        }
        @include mobile {
            .goodsItemBox {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    }
}
</style>
