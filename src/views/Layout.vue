<template>
    <div class="layout">
        <TopNav />
        <Header />
        <RouterView />
        <Footer />
    </div>
</template>

<script setup lang="ts">
import TopNav from "@/components/TopNav.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import { RouterView } from "vue-router";
</script>

<style scoped lang="scss"></style>
