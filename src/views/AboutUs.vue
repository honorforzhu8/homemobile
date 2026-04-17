<template>
  <div class="about-us-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">关于我们</span>
    </div>

    <!-- 协议列表 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list lines="one">
        <v-list-item link @click="goToUserAgreement">
          <v-list-item-title>用户协议</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToPrivacyPolicy">
          <v-list-item-title>隐私政策</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToPrivacySummary">
          <v-list-item-title>隐私政策摘要</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToPlatformRules">
          <v-list-item-title>平台信息管理规范</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToAnnouncement">
          <v-list-item-title>公告栏</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>


      </v-list>
    </v-card>

    <!-- 底部备案信息 -->
    <div class="footer-info text-center py-6">
      <div class="text-body-2 text-grey mb-2">
        ICP备案号：沪ICP备XXXXXXXX号-1
        <v-icon size="small" color="grey" class="ml-1">mdi-chevron-right</v-icon>
      </div>
      <div class="text-body-2 text-grey mb-2">
        网信算备XXXXXXXXXXXXXXXX号
      </div>
      <v-btn variant="text" color="grey" size="small" @click="withdrawConsent">
        撤回同意协议
      </v-btn>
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

function goToUserAgreement() {
  router.push('/user-agreement')
}

function goToPrivacyPolicy() {
  router.push('/privacy-policy')
}

function goToPrivacySummary() {
  router.push('/privacy-summary')
}

function goToPlatformRules() {
  router.push('/platform-rules')
}

function goToAnnouncement() {
  router.push('/announcement')
}

function withdrawConsent() {
  appStore.showToast('已撤回同意协议')
}

onMounted(() => {
  appStore.setPageTitle('关于我们')
})
</script>

<script lang="ts">
export default {
  name: 'AboutUsView',
}
</script>

<style scoped lang="scss">
.about-us-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.footer-info {
  margin-top: 32px;
}
</style>
