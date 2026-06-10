<template>
    <div class="homeWrapper">
        <HomeBanner />
        <div class="main">
            <HotGoods />
            <NewGoods />
            <ProductGoods />
        </div>
    </div>
</template>

<script setup lang="ts">
import HomeBanner from "@/components/HomeBanner.vue";
import HotGoods from "@/components/HotGoods.vue";
import NewGoods from "@/components/NewGoods.vue";
import ProductGoods from "@/components/ProductGoods.vue";
</script>

<style scoped lang="scss">
.homeWrapper {
    @include box(100%, auto);

    .main {
        @include box(90%, auto);
        // background: yellow;
        margin: 0 auto;
        overflow: hidden;
    }
}
</style>
