<template>
    <div class="hotGoodsWrapper">
        <TitleComponent title1="Trending" title2="Collections" />
        <div class="goodList">
            <div class="goodItem" v-for="item in sliceHotGoods" :key="item.id">
                <img :src="item.picture" alt="" />
                <p class="name">{{ item.title }}</p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import TitleComponent from "@/components/TitleComponent.vue";
import { ref, onMounted, computed } from "vue";
import { getHotGoodsApi } from "@/apis/home";
import type { HotGoodsListType } from "@/utils/type";

const hotGoods = ref<HotGoodsListType[]>([]);
const getHotGoods = async () => {
    const res = await getHotGoodsApi();
    hotGoods.value = res.data.result;
};

const sliceHotGoods = computed(() => {
    if (!hotGoods.value) return [];
    const shuffled = [...hotGoods.value].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
});

onMounted(() => {
    getHotGoods();
});
</script>

<style scoped lang="scss">
.hotGoodsWrapper {
    margin-top: 80px;
    .goodList {
        @include box(100%, auto);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        margin-top: 30px;
        .goodItem {
            width: 100%;
            aspect-ratio: auto;
            background: black;
            position: relative;
            overflow: hidden;
            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                transition: all 0.3s ease;
            }
            .name {
                position: absolute;
                bottom: 0;
                left: 0;
                padding: 10px 30px;
                background: $bgColor1;
                color: white;
                font-size: 16px;
                transition: all 0.3s ease;
            }
            &:hover {
                img {
                    transform: scale(1.1);
                }
                .name {
                    background: #ccc;
                }
            }
        }
        @include mobile {
            grid-template-columns: repeat(1, 1fr);
        }
    }
}
</style>
