<template>
  <div class="my-certifications-page">
    <!-- 顶部导航栏 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="header-content">
        <h1 class="title">我的认证</h1>
        <div class="shield-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/>
            <path d="M12 12l-2-2-6 3V10c0-2.21 1.79-4 4-4h8c2.21 0 4 1.79 4 4v3l-6-3z"/>
            <path d="M10 12l4 2 4-2"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 认证说明 -->
    <div class="cert-info">
      头像/实名/学历/婚况认证，让千万用户安心交友
    </div>

    <!-- 认证列表 -->
    <div class="cert-list">
      <!-- 头像认证 -->
      <div class="cert-item">
        <div class="cert-header">
          <div class="cert-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div class="cert-main">
            <div class="cert-title">头像认证</div>
            <div class="cert-desc">真人真照，大胆心动</div>
          </div>
          <div class="cert-status verified">已认证</div>
        </div>
      </div>

      <!-- 实名认证 -->
      <div class="cert-item">
        <div class="cert-header">
          <div class="cert-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
          </div>
          <div class="cert-main">
            <div class="cert-title">实名认证</div>
            <div class="cert-desc">真实身份，放心交友</div>
          </div>
          <div class="cert-status verified">已认证</div>
        </div>
        <div class="cert-details">
          <div class="detail-item">
            <span class="detail-label">姓名：</span>
            <span class="detail-value">李*</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">证件号：</span>
            <span class="detail-value">342622********2814</span>
          </div>
        </div>
      </div>

      <!-- 学历认证 -->
      <div class="cert-item">
        <div class="cert-header">
          <div class="cert-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/>
            </svg>
          </div>
          <div class="cert-main">
            <div class="cert-title">学历认证</div>
            <div class="cert-desc">真实学历，同频社交</div>
          </div>
          <div class="cert-status verified">已认证</div>
        </div>
        <div class="cert-details">
          <div class="detail-item">
            <span class="detail-label">学校：</span>
            <span class="detail-value">华中师范大学</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">学历：</span>
            <span class="detail-value">硕士 · 全日制</span>
          </div>
        </div>
        <div class="cert-actions">
          <button class="update-btn" @click="updateCertification('education')">更新认证</button>
        </div>
      </div>

      <!-- 婚况认证 -->
      <div class="cert-item">
        <div class="cert-header">
          <div class="cert-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
          <div class="cert-main">
            <div class="cert-title">婚况认证</div>
            <div class="cert-desc">真实婚况，杜绝隐瞒</div>
          </div>
          <div class="cert-status verified">已认证</div>
        </div>
        <div class="cert-details">
          <div class="detail-item">
            <span class="detail-label">婚姻状态：</span>
            <span class="detail-value">未婚</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">认证时间：</span>
            <span class="detail-value">2026年03月08日</span>
          </div>
        </div>
        <div class="cert-actions">
          <button class="update-btn" @click="updateCertification('marriage')">更新认证</button>
        </div>
      </div>
    </div>

    <!-- 联系客服 -->
    <div class="contact-support">
      <button class="contact-btn" @click="contactSupport">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
        联系客服
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { showToast } from '@/utils/toast'
import { ref } from 'vue'

const router = useRouter()
const appStore = useAppStore()

const goBack = () => {
  router.back()
}

const updateCertification = (type: string) => {
  showToast('更新认证功能开发中...')
  // 根据认证类型跳转到不同的认证页面
  if (type === 'education') {
    router.push('/education-verify')
  } else if (type === 'marriage') {
    router.push('/marriage-verify')
  }
}

const contactSupport = () => {
  showToast('联系客服功能开发中...')
}

// 设置页面标题
appStore.setPageTitle('我的认证')
</script>

<style scoped lang="scss">
.my-certifications-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航栏 */
.header {
  background: linear-gradient(135deg, #07C160 0%, #00B45A 100%);
  padding: 16px;
  padding-top: 48px; /* 适配顶部状态栏 */
  display: flex;
  align-items: center;
  position: relative;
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
  color: white;
  border-radius: 50%;
  transition: background 0.2s;
}

.back-btn:active {
  background: rgba(255, 255, 255, 0.2);
}

.header-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  position: relative;
}

.title {
  font-size: 18px;
  font-weight: 600;
  color: white;
  margin: 0;
}

.shield-icon {
  width: 28px;
  height: 28px;
  color: white;
  margin-left: 8px;
}

/* 认证说明 */
.cert-info {
  background: linear-gradient(135deg, #07C160 0%, #00B45A 100%);
  padding: 0 16px 16px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

/* 认证列表 */
.cert-list {
  margin: 16px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.cert-item {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.cert-item:last-child {
  border-bottom: none;
}

/* 认证头部 */
.cert-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.cert-icon {
  width: 48px;
  height: 48px;
  background: #f0fff4;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #07C160;
  margin-right: 12px;
}

.cert-main {
  flex: 1;
  min-width: 0;
}

.cert-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.cert-desc {
  font-size: 14px;
  color: #999;
}

.cert-status {
  font-size: 14px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 12px;
}

.cert-status.verified {
  background: #e6f7ee;
  color: #07C160;
}

.cert-status.unverified {
  background: #fff8e6;
  color: #fa8c16;
}

/* 认证详情 */
.cert-details {
  padding-left: 60px;
  margin-bottom: 12px;
}

.detail-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-label {
  color: #666;
  margin-right: 8px;
}

.detail-value {
  color: #333;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 认证操作 */
.cert-actions {
  display: flex;
  justify-content: flex-end;
  padding-left: 60px;
}

.update-btn {
  border: none;
  background: transparent;
  color: #07C160;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 8px;
  transition: background 0.2s;
}

.update-btn:active {
  background: #f0fff4;
}

/* 联系客服 */
.contact-support {
  padding: 16px;
  display: flex;
  justify-content: center;
}

.contact-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 24px;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.contact-btn:active {
  background: #f5f5f5;
  border-color: #ccc;
}
</style>