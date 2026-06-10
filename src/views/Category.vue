<template>
    <div class="categoryWrapper">
        <div class="main">
            <div class="navigation">
                <RouterLink to="/">首頁</RouterLink>
                <span>/</span>
                <p>{{ category?.name }}</p>
            </div>
            <div class="banner">
                <el-carousel trigger="click" class="bannerCarousel">
                    <el-carousel-item
                        v-for="item in banners"
                        :key="item"
                        class="bannerItem"
                    >
                        <img :src="item.imgUrl" alt="" />
                    </el-carousel-item>
                </el-carousel>
            </div>
            <div
                class="goodsList"
                v-for="item in category?.children"
                :key="item.id"
            >
                <div class="title">{{ item.name }}</div>
                <div class="goodsBox">
                    <GoodsItem
                        :item="goods"
                        v-for="goods in item.goods"
                        :key="goods.id"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { getCategoryApi } from "@/apis/category";
import { useRoute, onBeforeRouteUpdate } from "vue-router";
import { ref, onMounted } from "vue";
import { useBannerStore } from "@/store/bannerStore";
import { storeToRefs } from "pinia";
import GoodsItem from "@/components/GoodsItem.vue";
import type { CategoryDetailListType } from "@/utils/type";

const { banners } = storeToRefs(useBannerStore());
const { getBanner } = useBannerStore();

const route = useRoute();

const category = ref<CategoryDetailListType | null>(null);
const getCategory = async (categoryId: string) => {
    const res = await getCategoryApi(categoryId);
    category.value = res.data.result;
};

//路遙變化時重新調用getCategory
onBeforeRouteUpdate((to) => {
    const categoryId = to.params.id as string;
    getCategory(categoryId);
});

onMounted(() => {
    getCategory(route.params.id as string);
    getBanner();
});
</script>

<style scoped lang="scss">
.categoryWrapper {
    @include box(100%, auto);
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
        .banner {
            @include box(100%, auto);
            .bannerCarousel {
                @include box(100%, 300px);
                .bannerItem {
                    @include box(100%, 300px);
                    position: absolute;
                    img {
                        @include box(100%, 100%);
                        object-fit: cover;
                        display: block;
                    }
                }
            }
        }
        .goodsList {
            @include box(100%, auto);
            margin-top: 50px;
            .title {
                @include box(100%, 50px);
                @include flex;
                margin-bottom: 30px;
            }
            .goodsBox {
                @include box(100%, auto);
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 20px;
            }
        }
    }
    @include pad {
        .main {
            @include box(90%, auto);
            margin-top: 40px;
            .goodsList {
                .goodsBox {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
        }
    }
    @include mobile {
        .main {
            @include box(90%, auto);
            margin-top: 40px;
            .banner {
                .bannerCarousel {
                    height: 200px;
                    .bannerItem {
                        height: 200px;
                    }
                }
            }
            .goodsList {
                .goodsBox {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
        }
    }
}
</style>
