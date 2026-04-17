<template>
  <div class="notification-detail-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="page-title">{{ pageTitle }}</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 消息列表 -->
    <div v-if="hasNotifications" class="notification-list">
      <div 
        v-for="(item, index) in notifications" 
        :key="index"
        class="notification-item"
        @click="handleItemClick(item)"
      >
        <!-- 用户头像 -->
        <div class="user-avatar">
          <img :src="item.avatar" :alt="item.nickname" />
        </div>
        
        <!-- 内容区 -->
        <div class="content-area">
          <div class="user-info">
            <span class="nickname">{{ item.nickname }}</span>
            <span class="time">{{ item.time }}</span>
          </div>
          <div class="action-text">{{ item.action }}</div>
          <div v-if="item.content" class="quote-content">{{ item.content }}</div>
        </div>
        
        <!-- 右侧图片/图标 -->
        <div v-if="item.image" class="right-image">
          <img :src="item.image" />
        </div>
        <div v-else-if="type === 'like'" class="like-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF6B6B">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="empty-state">
      <div class="empty-illustration">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <!-- 可爱卡通形象 -->
          <circle cx="60" cy="55" r="35" fill="#F5F5F5" stroke="#E0E0E0" stroke-width="2"/>
          <!-- 左叶子 -->
          <ellipse cx="45" cy="25" rx="12" ry="18" fill="#90EE90" transform="rotate(-30 45 25)"/>
          <!-- 右叶子 -->
          <ellipse cx="75" cy="25" rx="12" ry="18" fill="#90EE90" transform="rotate(30 75 25)"/>
          <!-- 左眼 -->
          <circle cx="48" cy="50" r="5" fill="#333"/>
          <!-- 右眼 -->
          <circle cx="72" cy="50" r="5" fill="#333"/>
          <!-- 腮红左 -->
          <circle cx="42" cy="62" r="6" fill="#FFB6C1" opacity="0.6"/>
          <!-- 腮红右 -->
          <circle cx="78" cy="62" r="6" fill="#FFB6C1" opacity="0.6"/>
          <!-- 嘴巴 -->
          <ellipse cx="60" cy="68" rx="6" ry="4" fill="#FF6B6B"/>
          <!-- 身体 -->
          <path d="M35 85 Q60 95 85 85 L85 100 Q60 110 35 100 Z" fill="#F5F5F5" stroke="#E0E0E0" stroke-width="2"/>
          <!-- 小爪子 -->
          <circle cx="40" cy="95" r="8" fill="#F5F5F5" stroke="#E0E0E0" stroke-width="2"/>
          <circle cx="80" cy="95" r="8" fill="#F5F5F5" stroke="#E0E0E0" stroke-width="2"/>
          <!-- 杯子/物品 -->
          <rect x="15" y="70" width="20" height="25" rx="3" fill="#87CEEB" opacity="0.8"/>
          <rect x="18" y="68" width="14" height="4" rx="2" fill="#B0E0E6"/>
          <text x="22" y="85" font-size="10" fill="white">★</text>
        </svg>
      </div>
      <p class="empty-text">{{ emptyText }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const type = computed(() => route.params.type as string)

const pageTitle = computed(() => {
  switch (type.value) {
    case 'comment':
      return '评论通知'
    case 'like':
      return '点赞通知'
    case 'notice':
      return '系统通知'
    default:
      return '消息通知'
  }
})

const emptyText = computed(() => {
  switch (type.value) {
    case 'comment':
      return '暂未收到评论'
    case 'like':
      return '暂未收到点赞'
    case 'notice':
      return '暂无系统通知'
    default:
      return '暂无消息'
  }
})

// 模拟数据，实际应从接口获取
const hasNotifications = ref(false)

interface Notification {
  avatar: string
  nickname: string
  time: string
  action: string
  content?: string
  image?: string
}

const notifications = ref<Notification[]>([
  // 示例数据
  {
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '小雅',
    time: '10分钟前',
    action: '评论了你：',
    content: '真的吗？我也想去试试！',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=200&fit=crop',
  },
])

const goBack = () => {
  router.back()
}

const handleItemClick = (item: Notification) => {
  console.log('点击消息:', item)
}
</script>

<style scoped>
.notification-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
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

/* 消息列表 */
.notification-list {
  padding: 0 16px;
  background: white;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
}

.notification-item:last-child {
  border-bottom: none;
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content-area {
  flex: 1;
  min-width: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.time {
  font-size: 12px;
  color: #999;
}

.action-text {
  font-size: 14px;
  color: #666;
  margin-bottom: 6px;
}

.quote-content {
  font-size: 14px;
  color: #333;
  background: #f5f5f5;
  padding: 10px 12px;
  border-radius: 8px;
  line-height: 1.5;
}

.right-image {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.right-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.like-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 65px);
  padding: 40px;
}

.empty-illustration {
  margin-bottom: 20px;
}

.empty-text {
  font-size: 15px;
  color: #999;
  text-align: center;
}
</style>
