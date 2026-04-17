<template>
  <div class="following-list-page">
  <WhisperModal
    v-model:visible="showWhisperModal"
    :user="selectedUser"
    :remaining-count="5"
    placeholder="发送悄悄话给TA..."
    @update:visible="(val) => showWhisperModal = val"
    @send="handleWhisperSend"
  />
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">关注</h1>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <div class="loading-text">加载中...</div>
    </div>

    <!-- 用户卡片列表 -->
    <div v-else-if="followingUsers.length > 0" class="user-cards-grid">
      <div
        v-for="user in followingUsers"
        :key="user.id"
        class="user-card"
        @click="goToUserProfile(user.id)"
      >
        <!-- 已关注标签 -->
        <div class="followed-badge">已关注</div>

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
          <div class="follow-time">{{ user.followTime }}</div>
        </div>

        <!-- 打招呼按钮 -->
        <button class="greet-btn" @click.stop="onGreet(user)">
          <span class="greet-icon">Yo</span>
        </button>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="empty-state">
      <div class="empty-icon">👀</div>
      <div class="empty-text">还没有关注任何人</div>
      <div class="empty-subtext">去发现更多有趣的人吧</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usersData } from '@/data/user-profile'
import WhisperModal from '@/components/WhisperModal.vue'

const router = useRouter()

const isLoading = ref(false)
const showWhisperModal = ref(false)
const selectedUser = ref(null)

// 直接从静态数据取，不走异步
const followingUsers = [1, 2].map((id, idx) => {
  const user = usersData[id]
  return {
    id: user.id,
    nickname: user.nickname,
    photo: user.photos?.[0] || user.avatar,
    age: user.age,
    height: user.basicInfo?.find(i => i.type === 'height')?.value || '',
    followTime: idx === 0 ? '2小时前关注' : '昨天关注',
  }
})

const goBack = () => {
  router.back()
}

const goToUserProfile = (userId: number) => {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

const onGreet = (user: { id: number; nickname: string; avatar?: string; age?: number; height?: string }) => {
  selectedUser.value = user
  showWhisperModal.value = true
}

const handleWhisperSend = (content: string) => {
  console.log('发送悄悄话给', selectedUser.value.nickname, ':', content)
  showWhisperModal.value = false
  // 可以在这里添加发送请求的逻辑
  alert('悄悄话发送成功！')
}
</script>

<style scoped>
.following-list-page {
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

/* 用户卡片网格 */
.user-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 12px;
}

/* 用户卡片 */
.user-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  aspect-ratio: 3/4;
  cursor: pointer;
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

/* 已关注标签 */
.followed-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 12px;
  border-radius: 12px;
  z-index: 2;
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
  margin-bottom: 4px;
}

.dot {
  opacity: 0.7;
}

.follow-time {
  font-size: 12px;
  opacity: 0.8;
}

/* 打招呼按钮 */
.greet-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: #6366f1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
  transition: transform 0.2s;
}

.greet-btn:active {
  transform: scale(0.95);
}

.greet-icon {
  color: white;
  font-size: 14px;
  font-weight: 600;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f0f0f0;
  border-top-color: #07c160;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-top: 16px;
  font-size: 14px;
  color: #999;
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
