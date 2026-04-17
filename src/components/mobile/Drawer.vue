<template>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    :width="280"
    class="drawer"
  >
    <div class="drawer-content">
      <!-- 用户信息区域 -->
      <div class="user-section">
        <div class="user-avatar">
          <v-avatar size="48" color="#07C160">
            <v-icon color="white">mdi-account</v-icon>
          </v-avatar>
        </div>
        <div class="user-info">
          <div class="user-name">用户昵称</div>
          <div class="user-id">ID: 12345678</div>
        </div>
      </div>

      <v-divider />

      <!-- 菜单列表 -->
      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-cog-outline"
          title="应用设置"
          @click="goToAppSettings"
        />
        <v-list-item
          prepend-icon="mdi-shield-account-outline"
          title="隐私设置"
          @click="goToPrivacySettings"
        />
        <v-list-item
          prepend-icon="mdi-bell-outline"
          title="消息通知"
          @click="goToNotificationSettings"
        />
        <v-list-item
          prepend-icon="mdi-help-circle-outline"
          title="帮助与反馈"
          @click="goToFeedback"
        />
        <v-list-item
          prepend-icon="mdi-information-outline"
          title="关于我们"
          @click="goToAboutUs"
        />
      </v-list>
    </div>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const drawer = computed({
  get: () => appStore.drawer,
  set: (value) => appStore.setDrawer(value),
})

function goToAppSettings() {
  drawer.value = false
  router.push('/app-settings')
}

function goToPrivacySettings() {
  drawer.value = false
  router.push('/privacy-settings')
}

function goToNotificationSettings() {
  drawer.value = false
  router.push('/notification-settings')
}

function goToFeedback() {
  drawer.value = false
  router.push('/feedback')
}

function goToAboutUs() {
  drawer.value = false
  router.push('/about-us')
}
</script>

<style scoped lang="scss">
.drawer-content {
  padding-top: 16px;
}

.user-section {
  display: flex;
  align-items: center;
  padding: 16px;
  gap: 12px;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.user-id {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
