//頂部導航列表類型
export interface TopNavListType {
    title: string;
    path?: string;
    iconName: string;
    action: "navigate" | "logout";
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
//商品詳情資料類型
export interface GoodsDetailType {
    id: string;
    name: string;
    spuCode: string;
    desc: string;
    price: string;
    oldPrice: string;
    discount: number;
    inventory: number;
    brand: {
        id: string;
        name: string;
        nameEn: string;
        logo: string | null;
        picture: string | null;
        type: null;
        desc: string | null;
        place: null;
    };
    salesCount: number;
    commentCount: number;
    collectCount: number;
    mainVideos: [];
    videoScale: 1;
    mainPictures: [string];
    specs: [
        {
            name: string;
            id: string;
            values: [
                {
                    name: string;
                    picture: string;
                    desc: string;
                },
            ];
        },
    ];
    skus: [
        {
            id: string;
            skuCode: string;
            price: string;
            oldPrice: string;
            inventory: number;
            picture: string;
            specs: [
                {
                    name: string;
                    valueName: string;
                },
            ];
        },
    ];
    categories: [
        {
            id: string;
            name: string;
            layer: number;
            parent: {
                id: string;
                name: string;
                layer: number;
                parent: string | null;
            };
        },
        {
            id: string;
            name: string;
            layer: number;
            parent: string | null;
        },
    ];
    details: {
        pictures: [string];
        properties: [
            {
                name: string;
                value: string;
            },
        ];
    };
    isPreSale: boolean;
    isCollect: boolean | null;
    recommends: null;
    userAddresses: string[] | null;
    similarProducts: [
        {
            id: string;
            name: string;
            desc: string;
            price: string;
            picture: string;
            orderNum: number;
        },
    ];
    hotByDay: [
        {
            id: string;
            name: string;
            desc: string;
            price: string;
            picture: string;
            orderNum: number;
        },
    ];
    evaluationInfo: null;
}

//熱門商品詳情資料類型
export interface HotGoodsListType {
    desc: string;
    id: string;
    name: string;
    orderNum: number;
    picture: string;
    price: string;
}

//用戶資料類型
export interface UserInfoType {
    id: string;
    account: string;
    mobile: string;
    token: string;
    avatar: string;
    nickname: string;
    gender: string;
    birthday: string;
    cityCode: string;
    provinceCode: string;
    profession: string;
}

//用戶登入資料類型
export interface LoginDate {
    account: string;
    password: string;
    agree: boolean;
}
