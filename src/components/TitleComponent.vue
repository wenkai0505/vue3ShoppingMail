<template>
    <div class="title">
        <p class="p1">{{ title1 }}</p>
        <p class="p2">{{ title2 }}</p>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title1: string;
    title2: string;
}>();
</script>

<style scoped lang="scss">
.title {
    @include box(100%, 50px);
    @include flex;
    font-size: 36px;
    gap: 20px;
    .p1 {
        color: $fontColor1;
    }
}
</style>
