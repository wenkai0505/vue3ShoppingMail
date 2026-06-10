//頂部導航列表類型
export interface TopNavListType {
    title: string;
    path: string;
    iconName: string;
}

//首頁分類列表類型
export interface HomeCategoryListType {
    id: string;
    name: string;
    picture: string;
    children: [
        {
            id: string;
            name: string;
            picture: string;
        },
    ];
    goods: [
        {
            desc: string;
            id: string;
            name: string;
            orderNum: number | null;
            picture: string;
            price: string;
        },
    ];
}

//輪播圖資料類型
export interface BannerListType {
    id: string;
    imgUrl: string;
    hrefUrl: string;
    type: string;
}

//熱門推薦商品資料類型
export interface HotGoodsListType {
    id: string;
    picture: string;
    title: string;
    alt: string;
}

//新鮮好物資料類型
export interface NewGoodsListType {
    id: string;
    name: string;
    desc: string;
    price: string;
    picture: string;
    orderNum: number;
}

//商品列表資料類型
export interface ProductGoodsListType {
    id: string;
    name: string;
    picture: string;
    saleInfo: string;
    children: [
        {
            id: string;
            name: string;
            layer: number;
            parent: string | null;
        },
    ];
    goods: [
        {
            id: string;
            name: string;
            desc: string;
            price: string;
            picture: string;
            orderNum: number;
        },
    ];
}

//分類詳情資料類型
export interface CategoryDetailListType {
    children: [
        {
            brands: null;
            categories: null;
            goods: [
                {
                    desc: string;
                    id: string;
                    name: string;
                    orderNum: number;
                    picture: string;
                    price: string;
                },
            ];
            id: string;
            name: string;
            parentId: null;
            parentName: null;
            picture: string;
            saleProperties: null;
        },
    ];
    id: string;
    name: string;
    picture: string | null;
}
