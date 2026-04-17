<template>
  <div class="likes-view">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <div class="back-btn" @click="goBack">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </div>
      <span class="nav-title">喜欢</span>
    </div>

    <!-- 顶部统计 -->
    <div class="likes-stats">
      你喜欢了 <span class="stats-num">{{ likedUsers.length }}</span> 人，有人正在活跃
    </div>

    <!-- 用户卡片网格 -->
    <div class="user-grid">
      <div
        v-for="user in likedUsers"
        :key="user.id"
        class="user-card"
        @click="goToUserDetail(user.id)"
      >
        <!-- 相互喜欢标签 -->
        <div v-if="user.isMutualLike" class="mutual-like-badge">
          相互喜欢
        </div>
        
        <img
          :src="user.avatar"
          class="user-image"
          alt="user avatar"
        />
        
        <!-- 左下角标签 -->
        <div class="user-tags">
          <div class="tag-row">{{ user.tag1 }}</div>
          <div class="tag-row">{{ user.tag2 }}</div>
        </div>

        <!-- 右下角打招呼按钮 -->
        <div class="greet-btn" @click.stop="sendGreet(user.id)">
          <span class="greet-text">hi</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usersData } from '@/data/user-profile'

const router = useRouter()

interface LikedUser {
  id: number
  avatar: string
  tag1: string
  tag2: string
  isMutualLike: boolean
}

// 从数据库中获取数据完善的用户
// id:1 yolo - 四重认证用户
// id:5 jas 66 - 精选页面封面用户
const likedUsers = ref<LikedUser[]>([
  {
    id: 5,
    avatar: usersData[5].avatar,
    tag1: '同城',
    tag2: '天蝎座',
    isMutualLike: true, // 显示相互喜欢标签
  },
  {
    id: 1,
    avatar: usersData[1].avatar,
    tag1: '科研人员',
    tag2: '985博士',
    isMutualLike: false,
  }
])

const goToUserDetail = (userId: number) => {
  // likes页面进入的用户主页显示"悄悄话"按钮
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}?source=likes`)
}

const sendGreet = (userId: number) => {
  // 发送打招呼消息
  console.log('Send greet to user:', userId)
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  document.title = '喜欢'
})
</script>

<style scoped>
.likes-view {
  min-height: 100vh;
  background-color: #fff;
  padding-bottom: 20px;
}

/* 顶部导航 */
.nav-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.nav-title {
  flex: 1;
  text-align: center;
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin-right: 32px;
}

/* 统计栏 */
.likes-stats {
  padding: 16px;
  font-size: 15px;
  color: #666;
}

.stats-num {
  color: #07c160;
  font-weight: 600;
  font-size: 18px;
}

/* 用户网格 */
.user-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px;
}

.user-card {
  position: relative;
  cursor: pointer;
  overflow: hidden;
  border-radius: 12px;
  aspect-ratio: 0.85;
}

.user-card:active {
  opacity: 0.9;
}

.user-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 相互喜欢标签 */
.mutual-like-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
  color: white;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 10px;
  z-index: 2;
}

/* 用户标签 */
.user-tags {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tag-row {
  font-size: 13px;
  color: white;
  font-weight: 500;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

/* 打招呼按钮 */
.greet-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
}

.greet-btn:active {
  transform: scale(0.95);
}

.greet-text {
  font-size: 13px;
  font-weight: 600;
  color: white;
  font-style: italic;
}
</style>
