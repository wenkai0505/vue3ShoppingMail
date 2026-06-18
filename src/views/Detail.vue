<template>
    <div class="detailWrapper">
        <div class="main">
            <!-- 麵包屑 -->
            <div class="navigation">
                <RouterLink to="/">首頁</RouterLink>
                <span>/</span>
                <RouterLink
                    :to="`/category/${goodsDetail?.categories[1].id}`"
                    >{{ goodsDetail?.categories[1].name }}</RouterLink
                >
                <span>/</span>
                <p>{{ goodsDetail?.name }}</p>
            </div>
            <!-- 商品主區 -->
            <div class="productMain">
                <!-- 左：圖片 -->
                <div class="gallery">
                    <div class="mainImage">
                        <img :src="activeImage" :alt="goodsDetail?.name" />
                    </div>
                    <div class="thumbList">
                        <div
                            class="thumbItem"
                            :class="{ active: activeImage === img }"
                            v-for="(
                                img, index
                            ) in goodsDetail?.mainPictures.slice(0, 4)"
                            :key="index"
                            @click="activeImage = img"
                        >
                            <img :src="img" alt="" />
                        </div>
                    </div>
                </div>
                <!-- 右：商品資訊 -->
                <div class="productInfo">
                    <h1 class="title">{{ goodsDetail?.name }}</h1>
                    <div class="meta">
                        <span class="stock">
                            {{
                                goodsDetail?.inventory
                                    ? "In stock"
                                    : "Out of stock"
                            }}
                        </span>
                        <span class="reviews"
                            >({{
                                goodsDetail?.commentCount ?? 0
                            }}
                            Reviews)</span
                        >
                    </div>
                    <div class="priceBox">
                        <span class="current">${{ goodsDetail?.price }}</span>
                        <span class="original"
                            >${{ goodsDetail?.oldPrice }}</span
                        >
                        <span v-if="goodsDetail?.discount" class="discount"
                            >{{ goodsDetail.discount }}% off</span
                        >
                    </div>
                    <div
                        class="optionGroup"
                        v-for="spec in goodsDetail?.specs"
                        :key="spec.id"
                    >
                        <p class="label">{{ spec.name }}</p>
                        <div v-if="spec.values[0]?.picture" class="colorList">
                            <button
                                v-for="val in spec.values"
                                :key="val.name"
                                class="colorItem"
                                :class="{
                                    active:
                                        selectedSpecs[spec.name] === val.name,
                                }"
                                :style="{
                                    backgroundImage: `url(${val.picture})`,
                                    backgroundSize: 'cover',
                                }"
                                @click="selectedSpecs[spec.name] = val.name"
                            />
                        </div>
                        <div v-else class="sizeList">
                            <button
                                v-for="val in spec.values"
                                :key="val.name"
                                class="sizeItem"
                                :class="{
                                    active:
                                        selectedSpecs[spec.name] === val.name,
                                }"
                                @click="selectedSpecs[spec.name] = val.name"
                            >
                                {{ val.name }}
                            </button>
                        </div>
                    </div>
                    <div class="optionGroup">
                        <p class="label">Quantity</p>
                        <div class="quantityBox">
                            <button @click="handleDecrease">-</button>
                            <span>{{ quantity }}</span>
                            <button @click="handleIncrease">+</button>
                        </div>
                    </div>
                    <div class="actionBox">
                        <button class="addBtn">Add To Bag</button>
                        <button class="wishBtn">Wishlist</button>
                    </div>
                    <ul class="detailList">
                        <li><span>SKU:</span> {{ goodsDetail?.spuCode }}</li>
                        <li>
                            <span>Vendor:</span>
                            {{ goodsDetail?.brand?.name }}
                        </li>
                        <li>
                            <span>Product type:</span>
                            {{ goodsDetail?.categories?.[1]?.name }}
                        </li>
                    </ul>
                    <p class="deliveryTip">
                        Free Standard Delivery on Purchase above $100
                    </p>
                </div>
            </div>
            <!-- 詳情 Tabs -->
            <div class="productTabs">
                <el-tabs v-model="activeTab">
                    <el-tab-pane label="Description" name="description">
                        <p v-if="goodsDetail?.desc" class="tabText descText">
                            {{ goodsDetail.desc }}
                        </p>

                        <div
                            v-if="goodsDetail?.details?.pictures?.length"
                            class="descGalleryWrapper"
                            :class="{ expanded: isDescExpanded }"
                        >
                            <p class="descImageCount">
                                {{ goodsDetail.details.pictures.length }}
                                detail
                                {{
                                    goodsDetail.details.pictures.length > 1
                                        ? "images"
                                        : "image"
                                }}
                            </p>
                            <div class="descGalleryContainer">
                                <div class="descGallery">
                                    <div
                                        v-for="(item, index) in goodsDetail
                                            .details.pictures"
                                        :key="index"
                                        class="descImageItem"
                                    >
                                        <img
                                            :src="item"
                                            :alt="`${goodsDetail?.name} detail ${index + 1}`"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                                <div
                                    v-if="!isDescExpanded"
                                    class="descGalleryFade"
                                />
                            </div>
                            <button
                                class="descToggleBtn"
                                type="button"
                                @click="isDescExpanded = !isDescExpanded"
                            >
                                {{
                                    isDescExpanded
                                        ? "Show Less"
                                        : "View Full Details"
                                }}
                            </button>
                        </div>

                        <p v-else-if="!goodsDetail?.desc" class="tabText">
                            No description available.
                        </p>
                    </el-tab-pane>
                    <el-tab-pane label="Product Details" name="details">
                        <table
                            v-if="goodsDetail?.details?.properties?.length"
                            class="specTable"
                        >
                            <tbody>
                                <tr
                                    v-for="item in goodsDetail.details
                                        .properties"
                                    :key="item.name"
                                >
                                    <th>{{ item.name }}</th>
                                    <td>{{ item.value }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <p v-else class="tabText">
                            No product details available.
                        </p>
                    </el-tab-pane>
                    <el-tab-pane label="Reviews" name="reviews">
                        <div class="reviewSummary">
                            <p>
                                ( Based on
                                {{ goodsDetail?.commentCount ?? 0 }} reviews )
                            </p>
                        </div>
                        <p v-if="!goodsDetail?.commentCount" class="tabText">
                            No reviews yet.
                        </p>
                    </el-tab-pane>
                    <el-tab-pane label="Delivery Info" name="delivery">
                        <p class="tabText">
                            Free Standard Delivery on Purchase above $100.
                            Orders are processed within 1-2 business days.
                        </p>
                    </el-tab-pane>
                </el-tabs>
            </div>
            <!-- 推薦商品 -->
            <div class="relatedSection">
                <TitleComponent title1="You May" title2="Also Like" />
                <div class="relatedList">
                    <GoodsItem
                        v-for="item in goodsDetail?.similarProducts"
                        :key="item.id"
                        :item="item"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import GoodsItem from "@/components/GoodsItem.vue";
import TitleComponent from "@/components/TitleComponent.vue";
import { useDetailGoods } from "@/composable/useDetailGoods";

const { goodsDetail, activeImage, selectedSpecs } = useDetailGoods();

const activeTab = ref("description");
const isDescExpanded = ref(false);
const quantity = ref(1);
const handleDecrease = () => {
    if (quantity.value > 1) quantity.value--;
};
const handleIncrease = () => {
    quantity.value++;
};
</script>
<style scoped lang="scss">
.detailWrapper {
    @include box(100%, auto);
    .main {
        @include box(80%, auto);
        @include center;
        margin-top: 50px;
        padding-bottom: 80px;
        .navigation {
            @include box(100%, 50px);
            @include flex;
            justify-content: flex-start;
            gap: 10px;
        }
        .productMain {
            @include box(100%, auto);
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            margin-top: 30px;
            .gallery {
                .mainImage {
                    @include box(100%, 500px);
                    overflow: hidden;
                    img {
                        @include box(100%, 100%);
                        object-fit: cover;
                    }
                }
                .thumbList {
                    @include box(100%, auto);
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 12px;
                    margin-top: 16px;
                    .thumbItem {
                        @include box(100%, 90px);
                        overflow: hidden;
                        cursor: pointer;
                        border: 2px solid transparent;
                        &.active {
                            border-color: $borderColor1;
                        }
                        img {
                            @include box(100%, 100%);
                            object-fit: cover;
                        }
                    }
                }
            }
            .productInfo {
                .title {
                    font-size: 32px;
                    font-weight: 500;
                    margin-bottom: 12px;
                }
                .meta {
                    @include flex;
                    justify-content: flex-start;
                    gap: 12px;
                    margin-bottom: 20px;
                    color: #666;
                    font-size: 14px;
                    .stock {
                        color: #2e7d32;
                    }
                }
                .priceBox {
                    @include flex;
                    justify-content: flex-start;
                    gap: 12px;
                    margin-bottom: 24px;
                    .current {
                        font-size: 28px;
                        font-weight: 600;
                    }
                    .original {
                        color: #999;
                        text-decoration: line-through;
                    }
                    .discount {
                        color: $fontColor1;
                    }
                }
                .optionGroup {
                    margin-bottom: 24px;
                    .label {
                        font-size: 14px;
                        font-weight: 600;
                        margin-bottom: 10px;
                    }
                    .colorList {
                        @include flex;
                        justify-content: flex-start;
                        gap: 10px;
                        .colorItem {
                            @include box(28px, 28px);
                            border-radius: 50%;
                            border: 2px solid #ddd;
                            cursor: pointer;
                            &.active {
                                border-color: #111;
                            }
                        }
                    }
                    .sizeList {
                        @include flex;
                        justify-content: flex-start;
                        flex-wrap: wrap;
                        gap: 10px;
                        .sizeItem {
                            min-width: 48px;
                            height: 40px;
                            padding: 0 12px;
                            border: 1px solid #ddd;
                            background: #fff;
                            cursor: pointer;
                            &.active {
                                border-color: #111;
                                background: #111;
                                color: #fff;
                            }
                        }
                    }
                    .quantityBox {
                        @include flex;
                        justify-content: flex-start;
                        gap: 0;
                        width: fit-content;
                        border: 1px solid #ddd;
                        button {
                            @include box(40px, 40px);
                            border: none;
                            background: #fff;
                            cursor: pointer;
                        }
                        span {
                            @include box(50px, 40px);
                            @include flex;
                            border-left: 1px solid #ddd;
                            border-right: 1px solid #ddd;
                        }
                    }
                }
                .actionBox {
                    @include flex;
                    justify-content: flex-start;
                    gap: 12px;
                    margin-bottom: 24px;
                    .addBtn,
                    .wishBtn {
                        height: 50px;
                        padding: 0 28px;
                        border: none;
                        cursor: pointer;
                        font-size: 14px;
                    }
                    .addBtn {
                        background: #111;
                        color: #fff;
                        &:hover {
                            background: $bgColor1;
                        }
                    }
                    .wishBtn {
                        background: #fff;
                        border: 1px solid #111;
                    }
                }
                .detailList {
                    margin-bottom: 16px;
                    li {
                        font-size: 14px;
                        line-height: 1.8;
                        color: #666;
                        span {
                            color: #111;
                            font-weight: 600;
                        }
                    }
                }
                .deliveryTip {
                    font-size: 14px;
                    color: $fontColor1;
                }
            }
        }
        .productTabs {
            margin-top: 60px;

            .specTable {
                width: 100%;
                border-collapse: collapse;
                margin-top: 8px;

                tr {
                    border-bottom: 1px solid #eee;

                    &:last-child {
                        border-bottom: none;
                    }
                }

                th,
                td {
                    padding: 14px 16px;
                    font-size: 14px;
                    line-height: 1.6;
                    text-align: left;
                    vertical-align: top;
                }

                th {
                    width: 30%;
                    min-width: 120px;
                    color: #111;
                    font-weight: 600;
                    background: #fafafa;
                    border-right: 1px solid #eee;
                }

                td {
                    color: #666;
                }
            }

            .tabText {
                line-height: 1.8;
                color: #666;
            }

            .descText {
                margin-bottom: 24px;
                padding-bottom: 24px;
                border-bottom: 1px solid #eee;
            }

            .descGalleryWrapper {
                margin-top: 8px;

                .descImageCount {
                    font-size: 13px;
                    color: #999;
                    margin-bottom: 12px;
                }

                .descGalleryContainer {
                    position: relative;
                }

                .descGallery {
                    @include box(100%, auto);
                    display: flex;
                    flex-direction: column;
                    gap: 0;
                    max-height: 480px;
                    overflow: hidden;
                    transition: max-height 0.4s ease;

                    .descImageItem {
                        @include box(100%, auto);
                        line-height: 0;

                        img {
                            width: 100%;
                            height: auto;
                            display: block;
                        }
                    }
                }

                .descGalleryFade {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 120px;
                    background: linear-gradient(
                        to bottom,
                        rgba(255, 255, 255, 0),
                        #fff
                    );
                    pointer-events: none;
                }

                .descToggleBtn {
                    @include box(100%, 48px);
                    margin-top: 16px;
                    border: 1px solid #111;
                    background: #fff;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.3s ease;

                    &:hover {
                        background: $bgColor1;
                        border-color: $bgColor1;
                        color: #fff;
                    }
                }

                &.expanded {
                    .descGallery {
                        max-height: none;
                    }
                }
            }

            .reviewSummary {
                @include flex;
                flex-direction: column;
                align-items: flex-start;
                margin-bottom: 24px;
            }
        }
        .relatedSection {
            margin-top: 80px;
            .relatedList {
                @include box(100%, auto);
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 20px;
                margin-top: 30px;
            }
        }
    }
    @include pad {
        .main {
            @include box(90%, auto);
            .productMain {
                grid-template-columns: 1fr;
            }
            .relatedSection .relatedList {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    }
    @include mobile {
        .main {
            @include box(90%, auto);
            margin-top: 40px;
            .productMain {
                grid-template-columns: 1fr;
                gap: 24px;
                .gallery .mainImage {
                    height: 320px;
                }
            }
            .relatedSection .relatedList {
                grid-template-columns: repeat(2, 1fr);
            }

            .productTabs .specTable {
                display: block;

                tbody,
                tr,
                th,
                td {
                    display: block;
                    width: 100%;
                }

                tr {
                    border-bottom: 1px solid #eee;
                    padding: 12px 0;
                }

                th {
                    border-right: none;
                    background: transparent;
                    padding-bottom: 4px;
                }

                td {
                    padding-top: 0;
                }
            }

            .productTabs .descGalleryWrapper .descGallery {
                max-height: 320px;
            }
        }
    }
}
</style>
