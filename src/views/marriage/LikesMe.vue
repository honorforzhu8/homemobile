<template>
  <div class="likes-me-section">
    <div class="likes-me-header">
      <div class="likes-count">
        <span class="count-number">{{ likesMeUsers.length }}</span>
        <span class="count-text">人喜欢了我</span>
      </div>
      <div class="likes-subtitle">解锁喜欢你的人，即刻匹配</div>
    </div>
    <div class="likes-grid">
      <div 
        v-for="user in likesMeUsers" 
        :key="user.id" 
        class="like-user-card" 
        @click="openUnlockModal(user)"
      >
        <img :src="user.photo" class="like-user-img" :alt="user.nickname" />
        <div class="like-user-overlay"></div>
        <div class="like-info">
          <div class="like-tag">{{ user.location }}</div>
          <div class="like-tag">{{ user.zodiac }}</div>
        </div>
        <div class="like-heart-btn" @click.stop="openLikeUserDetail(user)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      </div>
    </div>
    <button class="unlock-likes-btn" @click="emit('openVip')">
      解锁全部喜欢我的人
    </button>

    <MutualLikeModal
      v-model="showMutualLikeModal"
      :user="selectedLikeUser"
      @goToVip="handleGoToVip"
    />

    <!-- 查看对方资料弹窗 - 类似 RecentViewers 风格 -->
    <div v-if="showUnlockModal" class="unlock-modal-overlay" @click.self="closeUnlockModal">
      <div class="unlock-modal">
        <!-- 关闭按钮 -->
        <button class="modal-close-btn" @click="closeUnlockModal">
          <v-icon size="20" color="#999">mdi-close</v-icon>
        </button>
        
        <!-- 拖动条 -->
        <div class="modal-drag-bar"></div>
        
        <!-- 头部区域：标题和锁图标 -->
        <div class="modal-header">
          <div class="modal-titles">
            <div class="modal-title">查看对方资料</div>
            <div class="modal-subtitle">解锁喜欢你的人</div>
          </div>
          <!-- 锁图标 -->
          <div class="modal-lock-icon">
            <div class="lock-bg">
              <v-icon size="28" color="white">mdi-lock-open-outline</v-icon>
            </div>
          </div>
        </div>
        
        <!-- 用户信息 -->
        <div class="modal-user-info" v-if="selectedUnlockUser">
          <div class="user-avatar-wrapper">
            <img :src="selectedUnlockUser.photo" class="user-avatar" :alt="selectedUnlockUser.nickname" />
            <div class="avatar-lock-badge">
              <v-icon size="10" color="white">mdi-lock</v-icon>
            </div>
          </div>
          <div class="user-detail-text">
            {{ selectedUnlockUser.location || '同城' }} · {{ selectedUnlockUser.zodiac || '金牛座' }}
          </div>
        </div>
        
        <!-- 按钮组 -->
        <div class="modal-actions">
          <button class="action-btn-view" @click="viewOnlyTa">
            <span>只看ta (100🪙)</span>
          </button>
          <button class="action-btn-unlock" @click="unlockAll">
            <v-icon size="14" color="white">mdi-crown</v-icon>
            <span>解锁全部</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import { likesMeUsers } from './data'
import type { LikeUser } from './types'
import MutualLikeModal from '@/components/MutualLikeModal.vue'

const router = useRouter()
const { showToast } = useToast()

const emit = defineEmits<{
  (e: 'openVip'): void
}>()

const showMutualLikeModal = ref(false)
const selectedLikeUser = ref<LikeUser | null>(null)

// 解锁弹窗状态
const showUnlockModal = ref(false)
const selectedUnlockUser = ref<LikeUser | null>(null)

const openLikeUserDetail = (user: LikeUser) => {
  selectedLikeUser.value = user
  showMutualLikeModal.value = true
}

const handleGoToVip = () => {
  showMutualLikeModal.value = false
  router.push({
    path: '/vip-membership',
    query: {
      from: 'likesMe',
      count: likesMeUsers.length
    }
  })
}

// 打开解锁弹窗
const openUnlockModal = (user: LikeUser) => {
  selectedUnlockUser.value = user
  showUnlockModal.value = true
}

// 关闭解锁弹窗
const closeUnlockModal = () => {
  showUnlockModal.value = false
  selectedUnlockUser.value = null
}

// 只看TA
const viewOnlyTa = () => {
  closeUnlockModal()
  router.push({
    path: '/vip-membership',
    query: { from: 'likesMe', count: likesMeUsers.length }
  })
}

// 解锁全部
const unlockAll = () => {
  closeUnlockModal()
  router.push({
    path: '/vip-membership',
    query: { from: 'likesMe', count: likesMeUsers.length }
  })
}
</script>

<style scoped>
.likes-me-section {
  padding: 20px 16px;
  max-height: calc(100vh - 180px);
  overflow-y: auto;
  scrollbar-width: none;
}

.likes-me-section::-webkit-scrollbar {
  display: none;
}

.likes-me-header {
  margin-bottom: 20px;
}

.likes-count {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.count-number {
  font-size: 36px;
  font-weight: 700;
  color: #4CAF50;
}

.count-text {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.likes-subtitle {
  font-size: 14px;
  color: #999;
}

.likes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.like-user-card {
  position: relative;
  aspect-ratio: 3/4;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}

.like-user-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.like-user-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0,0.2) 50%,
    rgba(0, 0, 0, 0.5) 100%
  );
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.like-info {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 2;
}

.like-tag {
  font-size: 12px;
  color: white;
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 10px;
  border-radius: 10px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.like-heart-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #ff6b81 0%, #ff8fab 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(255, 107, 129, 0.4);
}

.unlock-likes-btn {
  width: 100%;
  padding: 16px;
  background: #1a1a2e;
  color: white;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 28px;
  cursor: pointer;
}

/* 解锁弹窗样式 - 类似 RecentViewers */
.unlock-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
}

.unlock-modal {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 20px 20px 0 0;
  padding: 16px 20px 32px;
  position: relative;
}

.modal-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.modal-drag-bar {
  width: 40px;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  margin: 0 auto 20px;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
}

.modal-titles {
  flex: 1;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.modal-subtitle {
  font-size: 14px;
  color: #999;
}

.modal-lock-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lock-bg {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
}

.user-avatar-wrapper {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 12px;
}

.user-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-lock-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 20px;
  height: 20px;
  background: #ff4757;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}

.user-detail-text {
  font-size: 14px;
  color: #666;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.action-btn-view {
  flex: 1;
  padding: 14px 16px;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 24px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn-unlock {
  flex: 1;
  padding: 14px 16px;
  background: #1a1a2e;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
</style>
