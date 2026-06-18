<template>
    <div class="goodItem" @click="handleClickDetail(item.id)">
        <div class="imgBox">
            <img :src="item.picture" alt="" />
            <!-- <div class="btn">ADD TO BAG</div> -->
        </div>
        <div class="info">
            <div class="text">{{ item.name }}</div>
            <div class="price">$:&nbsp;{{ item.price }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
defineProps<{
    item: any;
}>();

const router = useRouter();

const handleClickDetail = (id: string) => {
    router.push(`/detail/${id}`);
};
</script>

<style scoped lang="scss">
.goodItem {
    width: 100%;
    aspect-ratio: auto;
    position: relative;
    @include flex;
    flex-direction: column;
    .imgBox {
        @include box(100%, 100%);
        overflow: hidden;
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: all 0.3s ease;
        }
        .btn {
            @include box(100%, 50px);
            background: black;
            @include flex;
            color: white;
            position: absolute;
            bottom: 0;
            left: 0;
            transform: translateY(100%);
            transition: all 0.3s ease;
            z-index: 30;
            &:hover {
                background: $bgColor1;
            }
        }
    }

    .info {
        @include box(100%, auto);
        margin-top: 20px;
        .text,
        .price {
            @include box(100%, 30px);
            @include flex;
            font-size: 14px;
            text-align: center;
        }
    }
    &:hover {
        img {
            transform: scale(1.2);
        }
        .btn {
            transform: translateY(0);
        }
        .name {
            background: #ccc;
        }
    }
}
</style>
