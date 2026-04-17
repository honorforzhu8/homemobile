<template>
  <div class="hidden-users-page">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">不看ta的动态</h1>
    </div>

    <!-- 隐藏用户列表 -->
    <div v-if="hiddenUsers.length > 0" class="user-grid">
      <div
        v-for="user in hiddenUsers"
        :key="user.id"
        class="user-card"
      >
        <!-- 用户照片 -->
        <div class="user-photo">
          <img :src="user.photo" :alt="user.nickname" />
        </div>

        <!-- 用户信息 -->
        <div class="user-info">
          <div class="user-name">{{ user.nickname }}</div>
          <div class="user-meta">
            <span class="age">{{ user.age }}岁</span>
            <span class="dot">·</span>
            <span class="height">{{ user.height }}</span>
          </div>
        </div>

        <!-- 取消隐藏按钮（绿色圆形，用户图标） -->
        <button class="unhide-btn" @click.stop="unhideUser(user.id)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="empty-state">
      <div class="empty-icon">🙈</div>
      <div class="empty-text">还没有隐藏任何人</div>
      <div class="empty-subtext">隐藏后，你将不再看到TA的动态</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usersData } from '@/data/user-profile'
import { useAppStore } from '@/stores/app'
import { showToast } from '@/utils/toast'

const router = useRouter()
const appStore = useAppStore()

// 隐藏用户数据 - 严格按照图片
const hiddenUsers = ref([
  {
    id: 1,
    nickname: '子虚',
    photo: 'https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=400&h=500&fit=crop',
    age: 30,
    height: '165cm'
  },
  {
    id: 2,
    nickname: '猫猫快乐屋',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
    age: 30,
    height: '185cm'
  },
  {
    id: 3,
    nickname: '李狗蛋',
    photo: 'https://images.unsplash.com/photo-1535468850-5399b70115b3?w=400&h=500&fit=crop',
    age: 27,
    height: '168cm'
  }
])

const goBack = () => {
  router.back()
}

const unhideUser = (userId: number) => {
  hiddenUsers.value = hiddenUsers.value.filter(user => user.id !== userId)
  showToast('已取消隐藏')
}

// 设置页面标题
appStore.setPageTitle('不看ta的动态')
</script>

<style scoped lang="scss">
.hidden-users-page {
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

/* 用户网格 */
.user-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 16px;
}

/* 用户卡片 */
.user-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  aspect-ratio: 3/4;
}

.user-photo {
  position: absolute;
  inset: 0;
}

.user-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 用户信息 */
.user-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
}

.dot {
  opacity: 0.7;
}

/* 取消隐藏按钮 - 绿色圆形加号，右下角 */
.unhide-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #07C160;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.3);
}

.unhide-btn:active {
  transform: scale(0.95);
  box-shadow: 0 2px 6px rgba(7, 193, 96, 0.3);
}

.unhide-btn svg {
  width: 20px;
  height: 20px;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 8px;
}

.empty-subtext {
  font-size: 14px;
  color: #999;
}
</style>