<template>
  <div class="notifications-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="page-title">消息通知</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 分类入口 -->
    <div class="category-section">
      <div class="category-item" @click="goToCategory('comment')">
        <div class="category-icon comment">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
        </div>
        <span class="category-name">评论</span>
      </div>
      <div class="category-item" @click="goToCategory('like')">
        <div class="category-icon like">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/>
          </svg>
        </div>
        <span class="category-name">点赞</span>
      </div>
      <div class="category-item" @click="goToCategory('notice')">
        <div class="category-icon notice">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
        </div>
        <span class="category-name">通知</span>
      </div>
    </div>

    <!-- 消息列表 -->
    <div class="message-list">
      <!-- 分享三观卡片 -->
      <div class="message-item">
        <div class="message-time">03月09日 20:29</div>
        
        <!-- 分享三观卡片 -->
        <div class="values-card">
          <div class="values-banner">
            <div class="values-banner-content">
              <div class="values-banner-title">今天起<br>用「三观」交朋友</div>
              <div class="values-banner-subtitle">我们同频，我们双向奔赴</div>
            </div>
            <div class="values-banner-image">
              <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
                <rect x="20" y="10" width="20" height="50" rx="10" fill="#8B7355"/>
                <circle cx="30" cy="25" r="8" fill="#D4A574"/>
                <rect x="15" y="55" width="30" height="20" rx="3" fill="#A0826D"/>
                <circle cx="22" cy="20" r="4" fill="#FFE4C4"/>
                <circle cx="38" cy="20" r="4" fill="#FFE4C4"/>
              </svg>
            </div>
            <button class="values-share-btn" @click="goToShareValues">立即分享</button>
          </div>
          <div class="values-body">
            <h3 class="values-title">分享三观，匹配懂你的人</h3>
            <div class="values-points">
              <p class="values-point">
                <span class="point-icon">❤️</span>
                <span>终于悟了：选择条件容易，三观同频太难。</span>
              </p>
              <p class="values-point">
                <span class="point-icon">🤔</span>
                <span>关于恋爱、关于生活、关于未来，你一定有自己的坚守和底线。</span>
              </p>
              <p class="values-point">
                <span class="point-icon">💬</span>
                <span>聊聊你的真实态度，让懂你的人，早早看到你。</span>
              </p>
            </div>
            <div class="values-action" @click="goToShareValues">
              <span class="action-hands">👈</span>
              <span class="action-text highlight">分享我的观点</span>
              <span class="action-hands">👉</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 自我介绍卡片 -->
      <div class="message-item">
        <div class="message-time">02月04日 19:25</div>
        
        <!-- 活动卡片 -->
        <div class="activity-card">
          <div class="card-banner">
            <div class="banner-content">
              <div class="banner-title">我要认真做次自我介绍</div>
              <div class="banner-subtitle">把"我"说清楚，赢100成家币！</div>
            </div>
            <div class="banner-image">
              <div class="illustration">
                <span class="doc-icon">📄</span>
              </div>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">用一份真诚的自我介绍，交换一次真心的"你好"</h3>
            <p class="card-desc">
              💌我们为你预留了一个表达诚意的位置。花几分钟，认真做一次自我介绍。这不仅是对ta的尊重，也是对自己心意的整理。
            </p>
            <p class="card-desc">
              💰完成发布，即有机会赢取最高100成家币，感谢你的真诚～。
            </p>
            <div class="card-action" @click="goToActivity">
              <span class="action-hands">👈</span>
              <span class="action-text">立即围观</span>
              <span class="action-hands">👉</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部提示 -->
    <div class="empty-tip">没有更多消息通知了</div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}

const goToCategory = (type: string) => {
  router.push(`/notifications/${type}`)
}

const goToActivity = () => {
  console.log('参与活动')
}

const goToShareValues = () => {
  router.push('/share-values')
}
</script>

<style scoped>
.notifications-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

/* 顶部导航 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
}

.back-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.placeholder {
  width: 40px;
}

/* 分类入口 */
.category-section {
  display: flex;
  justify-content: space-around;
  padding: 24px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.category-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-icon.comment {
  background: #4CAF50;
}

.category-icon.like {
  background: #FF9800;
}

.category-icon.notice {
  background: #F44336;
}

.category-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 消息列表 */
.message-list {
  padding: 16px;
}

.message-time {
  text-align: center;
  font-size: 13px;
  color: #999;
  margin-bottom: 16px;
}

/* 活动卡片 */
.activity-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-banner {
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.banner-content {
  flex: 1;
}

.banner-title {
  font-size: 18px;
  font-weight: 700;
  color: #1976D2;
  line-height: 1.4;
  margin-bottom: 8px;
}

.banner-subtitle {
  font-size: 12px;
  color: #E53935;
  background: rgba(229, 57, 53, 0.1);
  padding: 4px 10px;
  border-radius: 12px;
  display: inline-block;
}

.illustration {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
}

.card-body {
  padding: 16px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px;
  line-height: 1.5;
}

.card-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 8px;
}

.card-desc:last-of-type {
  margin-bottom: 16px;
}

.card-action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #f0f0f0;
  cursor: pointer;
}

.action-hands {
  font-size: 14px;
}

.action-text {
  font-size: 14px;
  color: #4CAF50;
  font-weight: 600;
}

.action-text.highlight {
  color: #07c160;
}

/* 分享三观卡片 */
.values-card {
  background: #FDF6E9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 16px;
}

.values-banner {
  background: linear-gradient(135deg, #F5E6C8 0%, #E8D5B5 100%);
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.values-banner-content {
  flex: 1;
}

.values-banner-title {
  font-size: 22px;
  font-weight: 700;
  color: #5D4E37;
  line-height: 1.3;
  margin-bottom: 8px;
}

.values-banner-subtitle {
  font-size: 12px;
  color: #8B7355;
  background: rgba(139, 115, 85, 0.15);
  padding: 4px 12px;
  border-radius: 12px;
  display: inline-block;
}

.values-banner-image {
  width: 60px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.values-share-btn {
  position: absolute;
  right: 16px;
  bottom: 16px;
  background: #5D4E37;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.values-body {
  padding: 16px;
  background: white;
}

.values-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px;
}

.values-points {
  margin-bottom: 16px;
}

.values-point {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 8px;
}

.values-point:last-child {
  margin-bottom: 0;
}

.point-icon {
  flex-shrink: 0;
  font-size: 16px;
}

.values-action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #f0f0f0;
  cursor: pointer;
}

/* 底部提示 */
.empty-tip {
  text-align: center;
  padding: 32px 16px;
  font-size: 13px;
  color: #999;
}
</style>
