<template>
    <div class="headerWrapper">
        <div class="left">
            <div class="logo">
                <span>MG</span>
                <span>FASHION</span>
            </div>
        </div>
        <div class="right">
            <div class="menu">
                <div
                    class="item"
                    :class="{ active: item.id === route.params.id }"
                    v-for="item in homeCategory"
                    :key="item.id"
                    @click="handleClickCategory(item.id)"
                >
                    <p>{{ item.name }}</p>
                </div>
            </div>
            <div class="search">
                <Icon icon="mdi:search" class="icon" />
                <input type="text" placeholder="Search" />
            </div>
            <div class="buttonBox" v-if="isLogin">
                <div class="box order">
                    <Icon icon="mdi:file-document-outline" />
                    <div class="count">1</div>
                </div>
                <div class="box car">
                    <Icon icon="mdi:cart-outline" />
                    <div class="count">2</div>
                </div>
            </div>
            <div class="mobileMenu">
                <div class="menuIcon" @click="handleOpenMenu">
                    <Icon icon="mdi:menu" />
                </div>
                <div class="menuList" :class="{ active: isOpen }">
                    <div class="closeButton" @click="handleCloseMenu">
                        <Icon icon="mdi:close" />
                    </div>
                    <div class="lsitBox">
                        <div
                            class="listItem"
                            :class="{ active: item.id === route.params.id }"
                            v-for="item in homeCategory"
                            :key="item.id"
                            @click="handleClickCategory(item.id)"
                        >
                            {{ item.name }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { getHomeCategoryApi } from "@/apis/home";
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import type { HomeCategoryListType } from "@/utils/type";
import { useUserStore } from "@/store/userStore";
import { storeToRefs } from "pinia";

const router = useRouter();
const route = useRoute();

const userStore = useUserStore();
const { isLogin } = storeToRefs(userStore);

const isOpen = ref<boolean>(false);

const handleOpenMenu = () => {
    isOpen.value = true;
};
const handleCloseMenu = () => {
    isOpen.value = false;
};

const homeCategory = ref<HomeCategoryListType[]>([]);
const getHomeCategory = async () => {
    const res = await getHomeCategoryApi();
    homeCategory.value = res.data.result;
};

const handleClickCategory = (id: string) => {
    router.push(`/category/${id}`);
    isOpen.value = false;
};

onMounted(() => {
    getHomeCategory();
});
</script>

<style scoped lang="scss">
.headerWrapper {
    @include box(100%, 68px);
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
    padding: 0 20px;
    @include flex;
    justify-content: space-between;
    .left {
        .logo {
            gap: 5px;
            font-size: 24px;
            font-weight: 600;
            @include flex;
            span {
                display: block;
                &:nth-child(1) {
                    color: $fontColor1;
                }
            }
        }
    }
    .right {
        @include flex;
        position: relative;
        .menu {
            @include flex;
            gap: 10px;
            cursor: pointer;
            .item {
                position: relative;
                @include flex;
                padding: 10px 10px;
                p {
                    font-size: 14px;
                }
            }
            .active {
                p {
                    color: $fontColor1;
                }
            }
        }
        .search {
            @include box(auto, 40px);
            max-width: 150px;
            @include flex;
            border-bottom: 1px solid $borderColor1;
            margin-left: 10px;
            flex-shrink: 0;
            .icon {
                font-size: 24px;
                color: $fontColor1;
            }
            input {
                width: 90%;
            }
        }
        .buttonBox {
            margin-left: 10px;
            @include flex;
            gap: 10px;
            .box {
                font-size: 24px;
                color: $fontColor1;
                position: relative;
                .count {
                    @include box(15px, 15px);
                    border-radius: 50%;
                    background: black;
                    color: white;
                    line-height: 15px;
                    text-align: center;
                    font-size: 10px;
                    position: absolute;
                    bottom: -5px;
                    right: -5px;
                }
            }
        }
        .mobileMenu {
            margin-left: 10px;
            display: none;
            .menuIcon {
                font-size: 24px;
                color: $fontColor1;
            }
            .menuList {
                @include box(50%, 100vh);
                background: white;
                box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
                position: fixed;
                top: 0;
                right: 0;
                z-index: 100;
                transform: translateX(120%);
                transition: transform 0.3s ease-in-out;
                .lsitBox {
                    @include box(100%, 100%);
                    .listItem {
                        @include box(100%, 60px);
                        font-size: 14px;
                        @include flex;
                        border-bottom: 1px solid #eee;
                    }
                    .active {
                        color: $fontColor1;
                    }
                }
                .closeButton {
                    @include box(40px, 40px);
                    @include flex;
                    background: $bgColor1;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    position: absolute;
                    top: 0;
                    left: -40px;
                }
            }
            .active {
                transform: translateX(0);
            }
        }
        @include pad {
            .menu {
                display: none;
            }
            .search {
                width: 100px;
            }
            .mobileMenu {
                display: block;
            }
        }
        @include mobile {
            .menu {
                display: none;
            }
            .search {
                width: 100px;
            }
            .mobileMenu {
                display: block;
            }
        }
    }
}
</style>
