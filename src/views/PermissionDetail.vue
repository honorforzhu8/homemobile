<template>
  <div class="permission-detail-page">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">{{ pageTitle }}</h1>
    </div>

    <!-- 应用信息 -->
    <div class="app-info">
      <div class="app-icon">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect width="40" height="40" rx="10" fill="#07C160"/>
          <path d="M20 10C14.477 10 10 14.477 10 20C10 25.523 14.477 30 20 30C25.523 30 30 25.523 30 20C30 14.477 25.523 10 20 10Z" fill="white" fill-opacity="0.3"/>
          <path d="M20 14C16.686 14 14 16.686 14 20C14 23.314 16.686 26 20 26C23.314 26 26 23.314 26 20C26 16.686 23.314 14 20 14Z" fill="white"/>
        </svg>
      </div>
      <span class="app-name">成家立业</span>
    </div>

    <!-- 权限设置列表 -->
    <div class="settings-list">
      <!-- 通知权限 -->
      <template v-if="permissionType === 'notification'">
        <div class="setting-item">
          <div class="setting-label">显示通知</div>
          <div class="setting-switch">
            <div class="switch" :class="{ active: settings.showNotification }" @click="toggleSetting('showNotification')">
              <div class="switch-thumb"></div>
            </div>
          </div>
        </div>

        <div class="setting-group">
          <div class="setting-item sub-item" :class="{ disabled: !settings.showNotification }">
            <div class="setting-label">后台通知</div>
            <div class="setting-check" @click="toggleSetting('backgroundNotification')">
              <svg v-if="settings.backgroundNotification && settings.showNotification" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#4A90FF"/>
                <path d="M8 12L11 15L16 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ddd" stroke-width="2"/>
              </svg>
            </div>
          </div>

          <div class="setting-item sub-item" :class="{ disabled: !settings.showNotification }">
            <div class="setting-label">普通通知</div>
            <div class="setting-check" @click="toggleSetting('normalNotification1')">
              <svg v-if="settings.normalNotification1 && settings.showNotification" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#4A90FF"/>
                <path d="M8 12L11 15L16 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ddd" stroke-width="2"/>
              </svg>
            </div>
          </div>

          <div class="setting-item sub-item" :class="{ disabled: !settings.showNotification }">
            <div class="setting-label">普通通知</div>
            <div class="setting-check" @click="toggleSetting('normalNotification2')">
              <svg v-if="settings.normalNotification2 && settings.showNotification" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#4A90FF"/>
                <path d="M8 12L11 15L16 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ddd" stroke-width="2"/>
              </svg>
            </div>
          </div>

          <div class="setting-item sub-item" :class="{ disabled: !settings.showNotification }">
            <div class="setting-label">营销通知</div>
            <div class="setting-check" @click="toggleSetting('marketingNotification')">
              <svg v-if="settings.marketingNotification && settings.showNotification" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#4A90FF"/>
                <path d="M8 12L11 15L16 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ddd" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="setting-item">
          <div class="setting-label">显示角标</div>
          <div class="setting-switch">
            <div class="switch" :class="{ active: settings.showBadge }" @click="toggleSetting('showBadge')">
              <div class="switch-thumb"></div>
            </div>
          </div>
        </div>
      </template>

      <!-- 其他权限类型 -->
      <template v-else>
        <div class="permission-intro">
          <div class="intro-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="24" fill="#E8F5E9"/>
              <path :d="permissionIcon" fill="#07C160"/>
            </svg>
          </div>
          <h3 class="intro-title">{{ permissionTitle }}</h3>
          <p class="intro-desc">{{ permissionDesc }}</p>
        </div>

        <div class="setting-item">
          <div class="setting-label">允许访问</div>
          <div class="setting-switch">
            <div class="switch" :class="{ active: settings.allowed }" @click="toggleSetting('allowed')">
              <div class="switch-thumb"></div>
            </div>
          </div>
        </div>

        <div class="permission-usage" v-if="settings.allowed">
          <h4>使用场景</h4>
          <ul>
            <li v-for="(usage, index) in usageScenarios" :key="index">{{ usage }}</li>
          </ul>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()

const permissionType = computed(() => route.params.type as string)

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    notification: '成家立业',
    media: '媒体访问权限',
    camera: '相机权限',
    location: '位置权限',
    microphone: '麦克风权限',
    contacts: '通讯录权限'
  }
  return titles[permissionType.value] || '权限设置'
})

const permissionTitle = computed(() => {
  const titles: Record<string, string> = {
    media: '媒体访问权限',
    camera: '相机权限',
    location: '位置权限',
    microphone: '麦克风权限',
    contacts: '通讯录权限'
  }
  return titles[permissionType.value] || ''
})

const permissionDesc = computed(() => {
  const descs: Record<string, string> = {
    media: '允许应用访问您的相册，用于上传图片和视频',
    camera: '允许应用使用相机，用于拍照和录制视频',
    location: '允许应用获取您的位置信息，用于推荐附近用户',
    microphone: '允许应用使用麦克风，用于录制语音消息',
    contacts: '允许应用访问通讯录，用于屏蔽通讯录好友'
  }
  return descs[permissionType.value] || ''
})

const permissionIcon = computed(() => {
  const icons: Record<string, string> = {
    media: 'M28 16H20L18 14H14C12.9 14 12 14.9 12 16V32C12 33.1 12.9 34 14 34H34C35.1 34 36 33.1 36 32V20C36 18.9 35.1 18 34 18H30L28 16ZM24 30C21.8 30 20 28.2 20 26C20 23.8 21.8 22 24 22C26.2 22 28 23.8 28 26C28 28.2 26.2 30 24 30Z',
    camera: 'M36 14H30.34L28 11H20L17.66 14H12C10.9 14 10 14.9 10 16V32C10 33.1 10.9 34 12 34H36C37.1 34 38 33.1 38 32V16C38 14.9 37.1 14 36 14ZM24 30C21.24 30 19 27.76 19 25C19 22.24 21.24 20 24 20C26.76 20 29 22.24 29 25C29 27.76 26.76 30 24 30Z',
    location: 'M24 12C18.48 12 14 16.48 14 22C14 29 24 36 24 36C24 36 34 29 34 22C34 16.48 29.52 12 24 12ZM24 25C21.79 25 20 23.21 20 21C20 18.79 21.79 17 24 17C26.21 17 28 18.79 28 21C28 23.21 26.21 25 24 25Z',
    microphone: 'M24 14C21.79 14 20 15.79 20 18V24C20 26.21 21.79 28 24 28C26.21 28 28 26.21 28 24V18C28 15.79 26.21 14 24 14ZM32 24C32 28.42 28.42 32 24 32C19.58 32 16 28.42 16 24H14C14 29.06 17.84 33.18 22.5 33.88V38H25.5V33.88C30.16 33.18 34 29.06 34 24H32Z',
    contacts: 'M26 16C26 18.21 24.21 20 22 20C19.79 20 18 18.21 18 16C18 13.79 19.79 12 22 12C24.21 12 26 13.79 26 16ZM30 28C30 24.69 25.33 23 22 23C18.67 23 14 24.69 14 28V30H30V28Z'
  }
  return icons[permissionType.value] || ''
})

const usageScenarios = computed(() => {
  const scenarios: Record<string, string[]> = {
    media: ['上传学历图片进行身份认证', '上传个人照片', '聊天中发送图片和视频', '截屏分享功能'],
    camera: ['人脸验证', '发布唠唠时拍摄照片', '设置头像/封面', '聊天互动拍照', '举报/反馈时拍照'],
    location: ['优先推荐同城用户', '显示附近的用户', '距离计算和展示'],
    microphone: ['发送语音消息', '语音聊天功能'],
    contacts: ['通讯录屏蔽功能', '避免推荐通讯录好友']
  }
  return scenarios[permissionType.value] || []
})

const settings = ref({
  // 通知权限设置
  showNotification: true,
  backgroundNotification: true,
  normalNotification1: true,
  normalNotification2: true,
  marketingNotification: true,
  showBadge: true,
  // 其他权限设置
  allowed: true
})

function toggleSetting(key: keyof typeof settings.value) {
  settings.value[key] = !settings.value[key]
}

function goBack() {
  router.back()
}

// 设置页面标题
appStore.setPageTitle(pageTitle.value)
</script>

<style scoped lang="scss">
.permission-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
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
  color: #333;
}

.title {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  margin-right: 36px;
}

/* 应用信息 */
.app-info {
  display: flex;
  align-items: center;
  padding: 24px 16px;
  background: #f5f5f5;
}

.app-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  overflow: hidden;
  margin-right: 12px;
}

.app-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

/* 设置列表 */
.settings-list {
  background: white;
  margin: 0 12px;
  border-radius: 12px;
  overflow: hidden;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  &.disabled {
    opacity: 0.5;
    pointer-events: none;
  }
}

.setting-group {
  margin: 8px 0;
  padding: 8px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.sub-item {
  padding-left: 32px;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.setting-label {
  font-size: 16px;
  color: #333;
}

/* 开关样式 */
.switch {
  width: 50px;
  height: 30px;
  background: #e0e0e0;
  border-radius: 15px;
  position: relative;
  cursor: pointer;
  transition: background 0.3s;

  &.active {
    background: #4A90FF;

    .switch-thumb {
      transform: translateX(20px);
    }
  }
}

.switch-thumb {
  width: 26px;
  height: 26px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.3s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.setting-check {
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 权限介绍 */
.permission-intro {
  padding: 32px 16px;
  text-align: center;
  border-bottom: 1px solid #f0f0f0;
}

.intro-icon {
  margin-bottom: 16px;
}

.intro-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.intro-desc {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
}

/* 使用场景 */
.permission-usage {
  padding: 16px;
  background: #f9f9f9;
  margin: 16px;
  border-radius: 8px;

  h4 {
    font-size: 14px;
    font-weight: 600;
    color: #333;
    margin-bottom: 12px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    font-size: 14px;
    color: #666;
    padding: 6px 0;
    padding-left: 16px;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 12px;
      width: 6px;
      height: 6px;
      background: #07C160;
      border-radius: 50%;
    }
  }
}
</style>
