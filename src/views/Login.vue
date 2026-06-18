<template>
    <div class="login">
        <div class="loginBg" aria-hidden="true">
            <div class="brandMark">
                <span>MG</span>
                <span>FASHION</span>
            </div>
        </div>
        <div class="loginContent">
            <div class="back" @click="router.push('/')">回首頁</div>
            <div class="title">用戶登入</div>
            <div class="formBox">
                <el-form :model="formDate" :rules="rules" ref="formRef">
                    <el-form-item label="用戶名" prop="account">
                        <el-input
                            placeholder="請輸入用戶名"
                            v-model="formDate.account"
                        />
                    </el-form-item>
                    <el-form-item label="密碼" prop="password">
                        <el-input
                            placeholder="請輸入用戶密碼"
                            v-model="formDate.password"
                        />
                    </el-form-item>
                    <el-form-item prop="agree">
                        <el-checkbox v-model="formDate.agree"
                            >用戶協議</el-checkbox
                        >
                    </el-form-item>
                    <el-form-item>
                        <el-button
                            type="primary"
                            size="large"
                            @click="handleLogin"
                            >登入</el-button
                        >
                    </el-form-item>
                </el-form>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import type { FormInstance } from "element-plus";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/userStore";
import type { LoginDate } from "@/utils/type";

const router = useRouter();
const userStore = useUserStore();

const formDate = ref<LoginDate>({
    account: "",
    password: "",
    agree: false,
});

const validateAgree = (rule: any, value: any, callback: any) => {
    if (value) {
        callback();
    } else {
        callback(new Error("請勾選用戶協議"));
    }
};

const rules = {
    account: [{ required: true, message: "請輸入用戶名", trigger: "blur" }],
    password: [
        {
            required: true,
            message: "請輸入用戶密碼",
            trigger: "blur",
        },
    ],
    agree: [{ validator: validateAgree }],
};

const formRef = ref<FormInstance>();
const handleLogin = async () => {
    if (!formRef.value) return;
    formRef.value.validate(async (valid: boolean) => {
        if (valid) {
            const data = {
                account: formDate.value.account,
                password: formDate.value.password,
            };
            const res = await userStore.getUserInfo(data);

            //@ts-ignore
            ElMessage({
                type: "success",
                message: "登入成功",
            });
            router.push("/");
        }
    });
};
</script>

<style scoped lang="scss">
.login {
    @include box(100%, 100vh);
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: #fafafa;
    overflow: hidden;
    position: relative;

    &::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: #111;
        z-index: 10;
    }

    .loginBg {
        position: relative;
        background-color: #e8d4d5;
        background-image:
            linear-gradient(
                120deg,
                rgba(255, 255, 255, 0.35) 0%,
                rgba(255, 255, 255, 0.15) 50%,
                rgba(143, 107, 108, 0.08) 100%
            ),
            linear-gradient(
                160deg,
                #faf5f5 0%,
                #f0e0e1 28%,
                #e0c8c9 55%,
                #d4b4b5 78%,
                #c9a8a9 100%
            ),
            url("/images/login-bg.jpg");
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;

        &::after {
            content: "";
            position: absolute;
            right: -60px;
            top: 18%;
            width: 260px;
            height: 260px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.45);
            pointer-events: none;
        }

        .brandMark {
            position: absolute;
            left: 48px;
            bottom: 48px;
            display: flex;
            gap: 8px;
            font-size: 32px;
            font-weight: 600;
            color: #111;
            letter-spacing: 2px;
            z-index: 1;

            span:first-child {
                color: $fontColor1;
            }
        }
    }

    .loginContent {
        @include flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 40px;
        position: relative;
        z-index: 1;
        background: linear-gradient(
            135deg,
            #ffffff 0%,
            #faf7f7 55%,
            #f3ecec 100%
        );

        &::before {
            content: "";
            position: absolute;
            left: -120px;
            bottom: -120px;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(
                circle,
                rgba(143, 107, 108, 0.06) 0%,
                rgba(143, 107, 108, 0) 72%
            );
            pointer-events: none;
        }
    }

    .back {
        position: absolute;
        top: 36px;
        left: 40px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: #666;
        cursor: pointer;
        z-index: 2;
        transition: color 0.3s ease;

        &::before {
            content: "←";
            font-size: 16px;
            line-height: 1;
            transition: transform 0.3s ease;
        }

        &:hover {
            color: $fontColor1;

            &::before {
                transform: translateX(-4px);
            }
        }
    }

    .title {
        width: 100%;
        max-width: 420px;
        font-size: 36px;
        font-weight: 600;
        color: #111;
        margin-bottom: 32px;
        letter-spacing: 1px;
        text-align: center;
        position: relative;
        z-index: 1;

        &::after {
            content: "";
            display: block;
            width: 48px;
            height: 3px;
            background: $bgColor1;
            margin: 12px auto 0;
        }
    }

    .formBox {
        @include box(100%, auto);
        max-width: 420px;
        padding: 48px 40px 40px;
        background: #fff;
        box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
        box-sizing: border-box;
        position: relative;
        z-index: 1;

        :deep(.el-form-item__label) {
            font-size: 14px;
            font-weight: 600;
            color: #111;
        }

        :deep(.el-input__wrapper) {
            border-radius: 0;
            box-shadow: none;
            border-bottom: 1px solid #ddd;
            padding: 8px 0;
            transition: border-color 0.3s ease;

            &:hover,
            &.is-focus {
                border-bottom-color: $borderColor1;
                box-shadow: none;
            }
        }

        :deep(.el-input__inner) {
            font-size: 14px;
            color: #111;

            &::placeholder {
                color: #999;
            }
        }

        :deep(.el-checkbox__label) {
            font-size: 14px;
            color: #666;
        }

        :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
            background-color: $bgColor1;
            border-color: $bgColor1;
        }

        :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
            color: #111;
        }

        :deep(.el-form-item) {
            margin-bottom: 28px;

            &:last-child {
                margin-bottom: 0;
                margin-top: 8px;
            }
        }

        :deep(.el-button--primary) {
            width: 100%;
            height: 50px;
            border: none;
            border-radius: 0;
            background: #111;
            font-size: 14px;
            letter-spacing: 1px;
            transition: background 0.3s ease;

            &:hover,
            &:focus {
                background: $bgColor1;
            }
        }
    }

    @include pad {
        grid-template-columns: 1fr;

        .loginBg {
            min-height: 220px;

            .brandMark {
                left: 24px;
                bottom: 24px;
                font-size: 24px;
            }
        }

        .loginContent {
            padding: 32px 20px 40px;
        }

        .back {
            top: 28px;
            left: 20px;
        }

        .title {
            font-size: 30px;
            margin-bottom: 24px;
        }

        .formBox {
            max-width: 100%;
            padding: 40px 32px 32px;
        }
    }

    @include mobile {
        grid-template-columns: 1fr;

        .loginBg {
            min-height: 160px;

            &::after {
                width: 160px;
                height: 160px;
                right: -30px;
                top: 12%;
            }

            .brandMark {
                left: 20px;
                bottom: 20px;
                font-size: 20px;
            }
        }

        .loginContent {
            padding: 24px 16px 40px;
            justify-content: flex-start;
            padding-top: 64px;
        }

        .back {
            top: 20px;
            left: 16px;
            font-size: 13px;
        }

        .title {
            font-size: 28px;
            margin-bottom: 20px;
        }

        .formBox {
            padding: 32px 24px 28px;
        }
    }
}
</style>
