<template>
  <div class="settings-view">
    <!-- 顶部导航 -->
    <div class="settings-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <span class="header-title">设置</span>
      <div class="placeholder"></div>
    </div>

    <!-- 设置列表 -->
    <div class="settings-list">
      <!-- 手机号绑定 -->
      <div class="setting-item" @click="bindPhone">
        <span class="setting-label">手机号绑定</span>
        <div class="setting-right">
          <span class="setting-value">{{ userInfo.phone }}</span>
        </div>
      </div>

      <!-- 微信号绑定 -->
      <div class="setting-item" @click="bindWechat">
        <span class="setting-label">微信号绑定</span>
        <div class="setting-right">
          <span class="setting-value">{{ userInfo.wechat }}</span>
        </div>
      </div>

      <!-- 隐私设置 -->
      <div class="setting-item" @click="goToPrivacySettings">
        <span class="setting-label">隐私设置</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 消息通知 -->
      <div class="setting-item" @click="goToNotificationSettings">
        <span class="setting-label">消息通知</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 软件更新 -->
      <div class="setting-item" @click="checkUpdate">
        <span class="setting-label">软件更新</span>
        <div class="setting-right">
          <span class="setting-value">{{ version }}</span>
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 去给好评 -->
      <div class="setting-item" @click="goToRate">
        <span class="setting-label">去给好评</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 第三方信息共享清单 -->
      <div class="setting-item" @click="goToThirdPartyInfo">
        <span class="setting-label">第三方信息共享清单</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 个人信息收集清单 -->
      <div class="setting-item" @click="goToPersonalInfoCollection">
        <span class="setting-label">个人信息收集清单</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 关于我们 -->
      <div class="setting-item" @click="goToAboutUs">
        <span class="setting-label">关于我们</span>
        <div class="setting-right">
          <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

    </div>

    <!-- 退出登录 -->
    <div class="logout-section">
      <button class="logout-btn" @click="logout">退出登录</button>
    </div>

    <!-- 退出确认对话框 -->
    <div class="dialog-overlay" v-if="logoutDialog" @click="logoutDialog = false">
      <div class="dialog-content" @click.stop>
        <div class="dialog-title">确认退出登录？</div>
        <div class="dialog-text">退出后需要重新登录才能使用完整功能</div>
        <div class="dialog-actions">
          <button class="dialog-btn cancel" @click="logoutDialog = false">取消</button>
          <button class="dialog-btn confirm" @click="confirmLogout">确认退出</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'
import { useRouter } from 'vue-router'

const appStore = useAppStore()
const router = useRouter()

const logoutDialog = ref(false)
const version = ref('5.48.5')

// 用户信息
const userInfo = reactive({
  phone: '158****2446',
  wechat: '已绑定',
})

// 手机号绑定
function bindPhone() {
  router.push('/bind-phone')
}

// 微信号绑定
function bindWechat() {
  appStore.showToast('微信绑定功能开发中')
}

// 隐私设置
function goToPrivacySettings() {
  router.push('/privacy-settings')
}

// 消息通知
function goToNotificationSettings() {
  router.push('/notification-settings')
}

// 检查更新
function checkUpdate() {
  appStore.showToast('当前已是最新版本')
}

// 去给好评
function goToRate() {
  appStore.showToast('跳转应用商店')
}

// 第三方信息共享清单
function goToThirdPartyInfo() {
  router.push('/third-party-info')
}

// 个人信息收集清单
function goToPersonalInfoCollection() {
  router.push('/personal-info-collection')
}

// 关于我们
function goToAboutUs() {
  router.push('/about-us')
}

// 返回
function goBack() {
  router.back()
}

// 退出登录
function logout() {
  logoutDialog.value = true
}

// 确认退出
function confirmLogout() {
  logoutDialog.value = false
  localStorage.removeItem('token')
  router.push('/')
}

onMounted(() => {
  appStore.setPageTitle('设置')
})
</script>

<style scoped lang="scss">
.settings-view {
  min-height: 100vh;
  background-color: #f5f5f5;
}

// 顶部导航
.settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.placeholder {
  width: 36px;
}

// 设置列表
.settings-list {
  background-color: white;
  margin-top: 12px;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background-color: white;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background-color: #fafafa;
  }
}

.setting-label {
  font-size: 15px;
  color: #333;
}

.setting-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.setting-value {
  font-size: 14px;
  color: #999;
}

.arrow-icon {
  flex-shrink: 0;
}

// 退出登录
.logout-section {
  padding: 40px 16px;
  display: flex;
  justify-content: center;
}

.logout-btn {
  font-size: 15px;
  color: #333;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 16px;

  &:active {
    opacity: 0.7;
  }
}

// 对话框
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-content {
  background-color: white;
  border-radius: 12px;
  width: 280px;
  padding: 20px;
  text-align: center;
}

.dialog-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.dialog-text {
  font-size: 14px;
  color: #999;
  margin-bottom: 20px;
}

.dialog-actions {
  display: flex;
  gap: 12px;
}

.dialog-btn {
  flex: 1;
  padding: 10px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  border: none;

  &.cancel {
    background-color: #f5f5f5;
    color: #666;
  }

  &.confirm {
    background-color: #07c160;
    color: white;
  }

  &:active {
    opacity: 0.8;
  }
}
</style>
