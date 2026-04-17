<template>
  <div class="privacy-summary-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">隐私政策摘要</span>
    </div>

    <!-- 隐私政策摘要内容 -->
    <div class="summary-content pa-4">
      <!-- 简介 -->
      <v-card class="mb-4" flat>
        <v-card-text class="pa-4">
          <p class="text-body-2 text-grey-darken-1">
            本摘要将帮助您快速了解成家立业平台（以下简称"我们"）如何收集、使用和保护您的个人信息，以及您享有的相关权利。
          </p>
        </v-card-text>
      </v-card>

      <!-- 收集信息摘要 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-database-outline</v-icon>
          我们收集哪些信息
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="info-item mb-3">
            <div class="text-body-2 font-weight-medium text-grey-darken-1 mb-1">基本信息</div>
            <div class="text-caption text-grey">昵称、性别、年龄、身高、学历、职业、收入、婚姻状况等</div>
          </div>
          <div class="info-item mb-3">
            <div class="text-body-2 font-weight-medium text-grey-darken-1 mb-1">联系信息</div>
            <div class="text-caption text-grey">手机号码、微信号、电子邮箱</div>
          </div>
          <div class="info-item mb-3">
            <div class="text-body-2 font-weight-medium text-grey-darken-1 mb-1">身份认证信息</div>
            <div class="text-caption text-grey">身份证、人脸数据、学历证明、房产/车辆证明等</div>
          </div>
          <div class="info-item mb-3">
            <div class="text-body-2 font-weight-medium text-grey-darken-1 mb-1">设备与位置信息</div>
            <div class="text-caption text-grey">设备型号、IP地址、GPS定位（经授权）</div>
          </div>
          <div class="info-item">
            <div class="text-body-2 font-weight-medium text-grey-darken-1 mb-1">使用记录</div>
            <div class="text-caption text-grey">浏览记录、搜索记录、聊天记录、互动行为</div>
          </div>
        </v-card-text>
      </v-card>

      <!-- 使用目的摘要 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-bullseye-arrow</v-icon>
          信息使用目的
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-row dense>
            <v-col cols="6" class="mb-2">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-heart-outline</v-icon>
                <div class="text-caption text-grey-darken-1">婚恋匹配</div>
              </div>
            </v-col>
            <v-col cols="6" class="mb-2">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-shield-check-outline</v-icon>
                <div class="text-caption text-grey-darken-1">身份核验</div>
              </div>
            </v-col>
            <v-col cols="6" class="mb-2">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-star-outline</v-icon>
                <div class="text-caption text-grey-darken-1">个性推荐</div>
              </div>
            </v-col>
            <v-col cols="6" class="mb-2">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-security</v-icon>
                <div class="text-caption text-grey-darken-1">安全保障</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-bell-outline</v-icon>
                <div class="text-caption text-grey-darken-1">服务通知</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="purpose-item text-center pa-3">
                <v-icon color="primary" size="28" class="mb-1">mdi-chart-line</v-icon>
                <div class="text-caption text-grey-darken-1">服务优化</div>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <!-- 信息共享摘要 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-share-variant-outline</v-icon>
          信息共享
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <p class="text-body-2 text-grey-darken-1 mb-3">
            我们不会与第三方共享您的个人信息，但以下情况除外：
          </p>
          <ul class="text-body-2 text-grey-darken-1 pl-4">
            <li class="mb-2">获得您的明确同意</li>
            <li class="mb-2">为提供服务所必需的合作伙伴（支付、存储等）</li>
            <li class="mb-2">法律法规或行政部门要求</li>
            <li>合并、收购等交易情形</li>
          </ul>
        </v-card-text>
      </v-card>

      <!-- 用户权利摘要 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-account-check-outline</v-icon>
          您的权利
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-list density="compact" class="pa-0">
            <v-list-item class="px-0">
              <template #prepend>
                <v-icon color="success" size="20">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title class="text-body-2">访问您的个人信息</v-list-item-title>
            </v-list-item>
            <v-list-item class="px-0">
              <template #prepend>
                <v-icon color="success" size="20">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title class="text-body-2">更正或补充您的信息</v-list-item-title>
            </v-list-item>
            <v-list-item class="px-0">
              <template #prepend>
                <v-icon color="success" size="20">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title class="text-body-2">删除您的个人信息</v-list-item-title>
            </v-list-item>
            <v-list-item class="px-0">
              <template #prepend>
                <v-icon color="success" size="20">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title class="text-body-2">撤回授权同意</v-list-item-title>
            </v-list-item>
            <v-list-item class="px-0">
              <template #prepend>
                <v-icon color="success" size="20">mdi-check-circle</v-icon>
              </template>
              <v-list-item-title class="text-body-2">注销账号</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card-text>
      </v-card>

      <!-- 保护措施摘要 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-lock-outline</v-icon>
          信息保护
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="d-flex align-center mb-3">
            <v-icon color="primary" size="20" class="mr-2">mdi-encryption-outline</v-icon>
            <span class="text-body-2 text-grey-darken-1">加密技术保护敏感信息</span>
          </div>
          <div class="d-flex align-center mb-3">
            <v-icon color="primary" size="20" class="mr-2">mdi-account-lock</v-icon>
            <span class="text-body-2 text-grey-darken-1">严格访问控制机制</span>
          </div>
          <div class="d-flex align-center mb-3">
            <v-icon color="primary" size="20" class="mr-2">mdi-shield-refresh</v-icon>
            <span class="text-body-2 text-grey-darken-1">定期安全风险评估</span>
          </div>
          <div class="d-flex align-center">
            <v-icon color="primary" size="20" class="mr-2">mdi-server-security</v-icon>
            <span class="text-body-2 text-grey-darken-1">数据存储于境内服务器</span>
          </div>
        </v-card-text>
      </v-card>

      <!-- 查看完整政策 -->
      <v-card class="mb-4" flat @click="goToFullPrivacyPolicy">
        <v-card-text class="pa-4 d-flex align-center justify-space-between">
          <div class="d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-file-document-outline</v-icon>
            <span class="text-body-1 font-weight-medium">查看完整隐私政策</span>
          </div>
          <v-icon color="grey" size="small">mdi-chevron-right</v-icon>
        </v-card-text>
      </v-card>

      <!-- 联系方式 -->
      <v-card flat class="mb-4">
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          <v-icon color="primary" class="mr-2">mdi-email-outline</v-icon>
          联系我们
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <p class="text-body-2 text-grey-darken-1 mb-1">
            如有任何疑问，请联系：
          </p>
          <p class="text-body-2 text-primary">chengjialiye@bjlgroup.com</p>
        </v-card-text>
      </v-card>

      <!-- 生效日期 -->
      <div class="text-center text-caption text-grey pt-2">
        生效日期：2025年1月1日
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

function goBack() {
  router.back()
}

function goToFullPrivacyPolicy() {
  router.push('/privacy-policy')
}

onMounted(() => {
  appStore.setPageTitle('隐私政策摘要')
})
</script>

<script lang="ts">
export default {
  name: 'PrivacySummaryView',
}
</script>

<style scoped lang="scss">
.privacy-summary-view {
  min-height: 100%;
  background-color: #f5f5f5;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.summary-content {
  padding-bottom: 24px;
}

.info-item {
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.purpose-item {
  background-color: #f8f9fa;
  border-radius: 8px;
  transition: all 0.2s;

  &:active {
    background-color: #e9ecef;
  }
}
</style>
