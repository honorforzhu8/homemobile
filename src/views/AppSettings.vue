<template>
  <div class="app-settings-page">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">成家立业</h1>
    </div>

    <!-- 应用信息 -->
    <div class="app-info">
      <div class="app-icon">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="12" fill="#07C160"/>
          <path d="M24 12C17.373 12 12 17.373 12 24C12 30.627 17.373 36 24 36C30.627 36 36 30.627 36 24C36 17.373 30.627 12 24 12Z" fill="white" fill-opacity="0.3"/>
          <path d="M24 17C20.134 17 17 20.134 17 24C17 27.866 20.134 31 24 31C27.866 31 31 27.866 31 24C31 20.134 27.866 17 24 17Z" fill="white"/>
        </svg>
      </div>
      <span class="app-name">成家立业</span>
    </div>

    <!-- 设置列表 -->
    <div class="settings-list">
      <!-- 通知管理 -->
      <div class="setting-item" @click="goToNotificationManage">
        <div class="setting-content">
          <div class="setting-title">通知管理</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 权限 -->
      <div class="setting-item" @click="goToPermissions">
        <div class="setting-content">
          <div class="setting-title">权限</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 流量使用情况 -->
      <div class="setting-item" @click="goToDataUsage">
        <div class="setting-content">
          <div class="setting-title">流量使用情况</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 存储 -->
      <div class="setting-item" @click="goToStorage">
        <div class="setting-content">
          <div class="setting-title">存储</div>
          <div class="setting-subtitle">内部存储空间已使用 726 MB</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 耗电详情 -->
      <div class="setting-item" @click="goToBattery">
        <div class="setting-content">
          <div class="setting-title">耗电详情</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 默认打开 -->
      <div class="setting-item" @click="goToDefaultOpen">
        <div class="setting-content">
          <div class="setting-title">默认打开</div>
          <div class="setting-subtitle">未设置任何默认选项</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 闲置应用 -->
    <div class="section-title">闲置应用</div>
    <div class="settings-list">
      <div class="setting-item">
        <div class="setting-content">
          <div class="setting-title">暂停闲置应用的活动</div>
        </div>
        <div class="setting-switch">
          <div class="switch" :class="{ active: settings.pauseIdleApp }" @click="toggleSetting('pauseIdleApp')">
            <div class="switch-thumb"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 商店 -->
    <div class="section-title">商店</div>
    <div class="settings-list">
      <div class="setting-item" @click="goToStore">
        <div class="setting-content">
          <div class="setting-title">商店</div>
        </div>
        <div class="setting-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

const settings = ref({
  pauseIdleApp: true
})

function toggleSetting(key: keyof typeof settings.value) {
  settings.value[key] = !settings.value[key]
}

function goBack() {
  router.back()
}

function goToNotificationManage() {
  router.push('/permission/notification')
}

function goToPermissions() {
  router.push('/system-permissions')
}

function goToDataUsage() {
  // 流量使用情况
}

function goToStorage() {
  // 存储
}

function goToBattery() {
  // 耗电详情
}

function goToDefaultOpen() {
  // 默认打开
}

function goToStore() {
  // 商店
}

// 设置页面标题
appStore.setPageTitle('成家立业')
</script>

<style scoped lang="scss">
.app-settings-page {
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
  flex-direction: column;
  align-items: center;
  padding: 32px 16px;
  background: #f5f5f5;
}

.app-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
}

.app-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

/* 设置列表 */
.settings-list {
  background: white;
  margin: 0 0 8px 0;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.2s;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f5f5f5;
  }
}

.setting-content {
  flex: 1;
  min-width: 0;
}

.setting-title {
  font-size: 16px;
  color: #333;
}

.setting-subtitle {
  font-size: 13px;
  color: #999;
  margin-top: 2px;
}

.setting-arrow {
  width: 16px;
  height: 16px;
  margin-left: 8px;
  color: #ccc;
  flex-shrink: 0;
}

/* 分组标题 */
.section-title {
  padding: 16px 16px 8px;
  font-size: 13px;
  color: #999;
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
</style>
