<template>
    <div class="footerWrapper">
        <div class="footer">
            <span style="color: #fff">
                &copy; 2024 MG FASHION. All rights reserved. by Ryan
            </span>
        </div>
    </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.footerWrapper {
    @include box(100%, 100px);
    background: black;
    margin-top: 80px;
    @include flex;
    .footer {
    }
}
</style>
