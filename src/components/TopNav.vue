<template>
    <div class="topNavWrapper">
        <div class="left">facebook</div>
        <div class="right">
            <div class="list">
                <div
                    class="item active"
                    v-for="(item, index) in list"
                    :key="index"
                    @click="handleClick(item.path)"
                >
                    <Icon :icon="item.iconName" class="icon" />
                    <p>{{ item.title }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useRouter } from "vue-router";
import type { TopNavListType } from "@/utils/type";

const router = useRouter();

const handleClick = (path: string) => {
    router.push(path);
};

const list: TopNavListType[] = [
    {
        title: "Home",
        path: "/",
        iconName: "mdi:house-outline",
    },
    {
        title: "Login",
        path: "/login",
        iconName: "mdi:login",
    },
];
</script>

<style scoped lang="scss">
.topNavWrapper {
    @include box(100%, 40px);
    background: black;
    @include flex;
    justify-content: space-between;
    padding: 0 20px;
    .left {
    }
    .right {
        .list {
            @include flex;
            gap: 10px;
            .item {
                color: #aaa;
                font-size: 14px;
                @include flex;
                gap: 5px;
                cursor: pointer;
                &:hover {
                    font-size: 15px;
                }
                &:hover {
                    color: $fontColor1;
                }
            }
        }
    }
}
</style>
