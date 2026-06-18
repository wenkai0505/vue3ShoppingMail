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
            <!-- <div class="allCategory">
                <p>全部分類</p>
                <div class="allCategoryList">
                    <div
                        class="allCategoryItem"
                        v-for="item in category?.children"
                        :key="item.id"
                        @click="handleClickSubCategory(item.id)"
                    >
                        <p>{{ item.name }}</p>
                    </div>
                </div>
            </div> -->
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
import { useRoute } from "vue-router";
import { ref, onMounted, watch } from "vue";
import { useBannerStore } from "@/store/bannerStore";
import { storeToRefs } from "pinia";
import GoodsItem from "@/components/GoodsItem.vue";
import type { CategoryDetailListType } from "@/utils/type";
import { useRouter } from "vue-router";

const router = useRouter();

const { banners } = storeToRefs(useBannerStore());
const { getBanner } = useBannerStore();

const route = useRoute();

const category = ref<CategoryDetailListType | null>(null);
const getCategory = async () => {
    const res = await getCategoryApi(route.params.id as string);
    category.value = res.data.result;
};

//路遙變化時重新調用getCategory
watch(
    () => {
        return route.params.id;
    },
    () => {
        getCategory();
    },
);

const handleClickSubCategory = (id: string) => {
    router.push(`/category/sub/${id}`);
};

onMounted(() => {
    getCategory();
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
        .allCategory {
            @include box(100%, auto);
            .allCategoryList {
                @include box(100%, auto);
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 20px;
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
