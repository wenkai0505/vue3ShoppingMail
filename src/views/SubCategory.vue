<template>
    <div class="subcategoryWrapper">
        <div class="main">
            <div class="navigation">
                <RouterLink to="/">首頁</RouterLink>
                <span>/</span>
                <p></p>
                <RouterLink :to="`/category/${subCategroy?.parentId}`">
                    {{ subCategroy?.parentName }}
                </RouterLink>
                <span>/</span>
                <p>{{ subCategroy?.name }}</p>
            </div>
            <div class="goodsList">
                <GoodsItem
                    :item="item"
                    v-for="item in goodsList?.items"
                    :key="item.id"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { getCategoryFilterApi, getSubCategoryGoodsApi } from "@/apis/category";
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import GoodsItem from "@/components/GoodsItem.vue";

const route = useRoute();

const subCategroy = ref();
const id = route.params.id as string;
const getCategoryFilter = async () => {
    const res = await getCategoryFilterApi(id);
    subCategroy.value = res.data.result;
    // console.log(res.data.result);
};

const goodsList = ref();
const reqDate = ref({
    categoryId: route.params.id as string,
    page: 1,
    pageSize: 50,
    sortField: "publishTime",
});
const getSubCategoryGoods = async () => {
    const res = await getSubCategoryGoodsApi(reqDate.value);
    goodsList.value = res.data.result;
    // console.log(res.data.result);
};

onMounted(() => {
    getCategoryFilter();
    getSubCategoryGoods();
});
</script>

<style scoped lang="scss">
.subcategoryWrapper {
    .main {
        @include box(80%, auto);
        @include center;
        margin-top: 50px;
        .navigation {
            @include box(100%, 50px);
            @include flex;
            justify-content: flex-start;
            gap: 10px;
        }
        .goodsList {
            @include box(100%, auto);
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 20px;
            @include pad {
                grid-template-columns: repeat(2, 1fr);
            }
            @include mobile {
                grid-template-columns: repeat(1, 1fr);
            }
        }
    }
}
</style>
