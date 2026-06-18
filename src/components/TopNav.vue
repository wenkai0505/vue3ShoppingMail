<template>
    <div class="topNavWrapper">
        <div class="left">facebook</div>
        <div class="right">
            <div class="list" v-if="!isLogin">
                <div
                    class="item active"
                    v-for="(item, index) in list"
                    :key="index"
                    @click="handleClick(item)"
                >
                    <Icon :icon="item.iconName" class="icon" />
                    <p>{{ item.title }}</p>
                </div>
            </div>
            <div class="list" v-else>
                <div class="userName">
                    你好 ~ {{ userStore?.userInfo?.account }}
                </div>
                <div
                    class="item active"
                    v-for="(item, index) in userList"
                    :key="index"
                    @click="handleClick(item)"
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
import { useUserStore } from "@/store/userStore";
import { storeToRefs } from "pinia";

const router = useRouter();
const userStore = useUserStore();
const { isLogin } = storeToRefs(userStore);

const list: TopNavListType[] = [
    {
        title: "Home",
        path: "/",
        iconName: "mdi:house-outline",
        action: "navigate",
    },
    {
        title: "Login",
        path: "/login",
        iconName: "mdi:login",
        action: "navigate",
    },
];
const userList: TopNavListType[] = [
    {
        title: "Home",
        path: "/",
        iconName: "mdi:house-outline",
        action: "navigate",
    },
    {
        title: "Member",
        path: "/member",
        iconName: "mdi:account",
        action: "navigate",
    },
    {
        title: "Logout",
        iconName: "mdi:login",
        action: "logout",
    },
];

const handleClick = (item: TopNavListType) => {
    if (item.action === "navigate") {
        if (!item.path) return;
        router.push(item.path);
        return;
    }

    userStore.clearUser();
    router.push("/");
};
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
            .userName {
                color: #aaa;
                font-size: 14px;
            }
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
