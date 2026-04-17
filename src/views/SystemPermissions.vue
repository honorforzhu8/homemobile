<template>
  <div class="system-permissions-page">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">系统权限</h1>
    </div>

    <!-- 权限列表 -->
    <div class="permissions-list">
      <!-- 通知权限 -->
      <div class="permission-item" @click="openPermissionSettings('notification')">
        <div class="permission-content">
          <div class="permission-title">通知权限</div>
          <div class="permission-desc">获取通知权限，以保证你能正常收到消息通知。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 媒体访问权限 -->
      <div class="permission-item" @click="openPermissionSettings('media')">
        <div class="permission-content">
          <div class="permission-title">媒体访问权限</div>
          <div class="permission-desc">当您上传学历图片、个人照片进行身份认证时，以及在与其他用户聊天过程中上传手机相册图片、视频时，以及在使用截屏分享功能时，我们会申请您的相册权限。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 相机权限 -->
      <div class="permission-item" @click="openPermissionSettings('camera')">
        <div class="permission-content">
          <div class="permission-title">相机权限</div>
          <div class="permission-desc">开启相机权限后，我们将用于人脸验证、内容拍摄（发布唠唠、设置头像/封面）、聊天互动、举报/反馈场景。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 位置权限 -->
      <div class="permission-item" @click="openPermissionSettings('location')">
        <div class="permission-content">
          <div class="permission-title">位置权限</div>
          <div class="permission-desc">您在使用成家立业服务时，为了为您优先推荐同城及附近用户，我们会收集您的设备所在位置信息。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 麦克风权限 -->
      <div class="permission-item" @click="openPermissionSettings('microphone')">
        <div class="permission-content">
          <div class="permission-title">麦克风权限</div>
          <div class="permission-desc">当您想上传语音信息时，我们会申请您的麦克风权限。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>

      <!-- 通讯录权限 -->
      <div class="permission-item" @click="openPermissionSettings('contacts')">
        <div class="permission-content">
          <div class="permission-title">通讯录权限</div>
          <div class="permission-desc">获取读取通讯录权限，以保证你能使用通讯录屏蔽功能，在成家立业上屏蔽自己的通讯录好友。</div>
        </div>
        <div class="permission-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

const goBack = () => {
  router.back()
}

const openPermissionSettings = (permissionType: string) => {
  // 跳转到对应权限的详情页面
  router.push(`/permission/${permissionType}`)
}

// 设置页面标题
appStore.setPageTitle('系统权限')
</script>

<style scoped lang="scss">
.system-permissions-page {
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

/* 权限列表 */
.permissions-list {
  background: white;
  margin-top: 8px;
}

.permission-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.2s;
}

.permission-item:active {
  background: #f5f5f5;
}

.permission-item:last-child {
  border-bottom: none;
}

.permission-content {
  flex: 1;
  min-width: 0;
}

.permission-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.permission-desc {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
}

.permission-arrow {
  width: 16px;
  height: 16px;
  margin-left: 8px;
  margin-top: 2px;
  color: #ccc;
  flex-shrink: 0;
}
</style>