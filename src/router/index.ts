import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Index",
            component: () => import("@/views/Layout.vue"),
            children: [
                {
                    path: "",
                    name: "Home",
                    component: () => import("@/views/Home.vue"),
                },
                {
                    path: "category/:id",
                    name: "Category",
                    component: () => import("@/views/Category.vue"),
                },
                {
                    path: "category/sub/:id",
                    name: "SubCategory",
                    component: () => import("@/views/SubCategory.vue"),
                },
                {
                    path: "detail/:id",
                    name: "Detail",
                    component: () => import("@/views/Detail.vue"),
                },
            ],
        },
        {
            path: "/login",
            name: "Login",
            component: () => import("@/views/Login.vue"),
        },
    ],
});

export default router;
