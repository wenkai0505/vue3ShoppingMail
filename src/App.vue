<script setup lang="ts">
import { RouterView } from "vue-router";
import "@/assets/styles/main.scss";

import { addCollection } from "@iconify/vue";
import solarIcons from "@iconify-json/mdi/icons.json";
addCollection(solarIcons);
</script>

<template>
    <RouterView />
</template>

<style scoped lang="scss"></style>
