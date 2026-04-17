<template>
  <div class="recommend-view">
    <!-- 返回按钮 -->
    <div class="back-header">
      <button class="back-btn" @click="$emit('back')">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>返回</span>
      </button>
      <div class="progress-indicator">
        <span class="current-count">{{ viewedCount + 1 }}</span>
        <span class="separator">/</span>
        <span class="total-count">{{ maxViewCount }}</span>
      </div>
    </div>

    <!-- 用户卡片 -->
    <div class="card-container" ref="cardContainer">
      <div
        class="user-card"
        :style="cardStyle"
        @touchstart="onTouchStart"
        @touchmove="onTouchMove"
        @touchend="onTouchEnd"
        @mousedown="onMouseDown"
      >
        <!-- 用户照片 -->
        <div class="avatar-section">
          <img :src="currentUser.photo" alt="avatar" class="avatar" />
          <div class="avatar-overlay"></div>
        </div>

        <!-- 用户基本信息 -->
        <div class="user-info">
          <div class="user-header">
            <span class="nickname">{{ currentUser.nickname }}</span>
            <span class="verify-badge">{{ currentUser.verify }}</span>
          </div>
          <div class="user-meta">{{ currentUser.meta }}</div>
          
          <!-- 标签 -->
          <div class="tags-section">
            <span class="tag" v-for="tag in currentUser.tags" :key="tag.text">
              <span class="tag-icon">{{ tag.icon }}</span>
              <span class="tag-text">{{ tag.text }}</span>
            </span>
          </div>
        </div>

        <!-- 滑动指示器 -->
        <div class="swipe-indicator left" :class="{ show: swipeOffset < -50 }">
          <span>跳过</span>
        </div>
        <div class="swipe-indicator right" :class="{ show: swipeOffset > 50 }">
          <span>喜欢</span>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="action-bar">
      <button class="action-btn reject" @click="handleSkip">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <button class="action-btn like" @click="handleLike">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>

    <!-- 提示文字 -->
    <div class="tip-text">
      <span v-if="viewedCount < maxViewCount - 1">左滑跳过，右滑喜欢</span>
      <span v-else>正在进入等待页面...</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useSwipeCard } from './composables/useSwipeCard'

const maxViewCount = 3

const {
  currentUser,
  viewedCount,
  swipeOffset,
  isAnimating,
  cardStyle, isExhausted,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onMouseDown,
  onReject,
  onLike,
  reset,
} = useSwipeCard(maxViewCount)

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'exhausted'): void
}>()

// 监听 isExhausted 状态，浏览完所有用户后触发 exhausted 事件
watch(isExhausted, (exhausted) => {
  if (exhausted) {
    emit('exhausted')
  }
})

// 处理跳过
const handleSkip = () => {
  if (isAnimating.value) return
  const result = onReject()
  if (result === 'waiting') {
    emit('exhausted')
  }
}

// 处理喜欢
const handleLike = () => {
  if (isAnimating.value) return
  const result = onLike()
  if (result === 'waiting') {
    emit('exhausted')
  }
}

defineExpose({ reset })
</script>

<style scoped>
.recommend-view {
  min-height: calc(100vh - 120px);
  background: linear-gradient(135deg, #ffeef8 0%, #fff5f5 50%, #ffe8f0 100%);
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.back-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: white;
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.back-btn:active {
  transform: scale(0.98);
  background: #f5f5f5;
}

.progress-indicator {
  background: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.current-count {
  color: #ff6b9d;
  font-weight: 600;
}

.separator {
  color: #999;
  margin: 0 4px;
}

.total-count {
  color: #666;
}

.card-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  min-height: 400px;
}

.user-card {
  width: 100%;
  max-width: 360px;
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
  cursor: grab;
  position: relative;
  touch-action: none;
}

.user-card:active {
  cursor: grabbing;
}

.avatar-section {
  position: relative;
  width: 100%;
  height: 420px;
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 150px;
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
}

.user-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  color: white;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.nickname {
  font-size: 24px;
  font-weight: 700;
}

.verify-badge {
  background: rgba(255,255,255,0.25);
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
}

.user-meta {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 12px;
}

.tags-section {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: rgba(255,255,255,0.25);
  padding: 4px 10px;
  border-radius: 14px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.swipe-indicator {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  padding: 12px 24px;
  border-radius: 30px;
  font-size: 18px;
  font-weight: 700;
  opacity: 0;
  transition: opacity 0.2s;
}

.swipe-indicator.left {
  left: 20px;
  background: rgba(255,255,255,0.9);
  color: #999;
  border: 2px solid #ddd;
}

.swipe-indicator.right {
  right: 20px;
  background: linear-gradient(135deg, #ff6b9d, #ff8fab);
  color: white;
  border: none;
}

.swipe-indicator.show {
  opacity: 1;
}

.action-bar {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 24px 0;
}

.action-btn {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 15px rgba(0,0,0,0.15);
}

.action-btn:active {
  transform: scale(0.95);
}

.action-btn.reject {
  background: #9CA3AF;
  color: white;
}

.action-btn.reject .icon {
  width: 28px;
  height: 28px;
}

.action-btn.like {
  background: #FF5A7E;
  color: white;
}

.action-btn.like .icon {
  width: 28px;
  height: 28px;
}

.tip-text {
  text-align: center;
  font-size: 14px;
  color: #999;
  padding-bottom: 20px;
}
</style>
