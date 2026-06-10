<template>
    <div class="bannerWrapper">
        <el-carousel trigger="click" class="banner">
            <el-carousel-item
                v-for="item in banners"
                :key="item.id"
                class="bannerItem"
            >
                <img :src="item.imgUrl" alt="" />
            </el-carousel-item>
        </el-carousel>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useBannerStore } from "@/store/bannerStore";
import { storeToRefs } from "pinia";

const { banners } = storeToRefs(useBannerStore());
const { getBanner } = useBannerStore();

onMounted(async () => {
    await getBanner();
});
</script>

<style scoped lang="scss">
.banner {
    @include box(100%, 630px);
    .bannerItem {
        width: 100%;
        height: 630px;
    }
    img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
    }
    @include pad {
        @include box(100%, 450px);
        .bannerItem {
            height: 450px;
        }
    }
    @include mobile {
        @include box(100%, 300px);
        .bannerItem {
            height: 300px;
        }
    }
}
</style>
