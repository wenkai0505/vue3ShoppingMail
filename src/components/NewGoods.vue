<template>
    <div class="newGoodsWrapper">
        <TitleComponent title1="Best Selling" title2="Products" />
        <div class="goodList">
            <GoodsItem :item="item" v-for="item in newGoods" :key="item.id" />
        </div>
    </div>
</template>

<script setup lang="ts">
import TitleComponent from "@/components/TitleComponent.vue";
import { ref, onMounted } from "vue";
import { getNewGoodsApi } from "@/apis/home";
import GoodsItem from "@/components/GoodsItem.vue";
import type { NewGoodsListType } from "@/utils/type";

const newGoods = ref<NewGoodsListType[]>([]);
const getNewGoods = async () => {
    const res = await getNewGoodsApi();
    newGoods.value = res.data.result;
};

onMounted(() => {
    getNewGoods();
});
</script>

<style scoped lang="scss">
.newGoodsWrapper {
    margin-top: 80px;
    .goodList {
        @include box(100%, auto);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        margin-top: 30px;

        @include mobile {
            grid-template-columns: repeat(2, 1fr);
        }
    }
}
</style>
