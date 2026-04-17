<template>
  <div class="recent-viewers-section">
    <div class="viewers-stats position-relative">
      <div class="stat-item">
        <div class="stat-number">415</div>
        <div class="stat-label">总浏览量</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">1</div>
        <div class="stat-label">今日访客</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">1</div>
        <div class="stat-label">今日浏览量</div>
      </div>
    </div>

    <div class="viewers-section">
      <div class="section-header">
        <span class="section-dot today"></span>
        <span class="section-name">今日来访</span>
        <span class="section-help">?</span>
      </div>
      <div class="viewers-grid today-grid">
        <div 
          v-for="user in todayVisitors" 
          :key="user.id" 
          class="viewer-card"
          @click="openUnlockModal(user)"
        >
          <img :src="user.photo" class="viewer-img" :alt="user.nickname" />
          <div class="viewer-overlay"></div>
          <div class="viewer-content">
            <div v-if="user.isNew" class="viewer-new">NEW!</div>
            <div class="viewer-tags">
              <div v-for="tag in user.tags" :key="tag" class="viewer-tag">{{ tag }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="viewers-section">
      <div class="section-header">
        <span class="section-dot yesterday"></span>
        <span class="section-name">昨日来访</span>
      </div>
      <div class="viewers-grid yesterday-grid">
        <div 
          v-for="user in yesterdayVisitors" 
          :key="user.id" 
          class="viewer-card"
          @click="openUnlockModal(user)"
        >
          <img :src="user.photo" class="viewer-img" :alt="user.nickname" />
          <div class="viewer-overlay"></div>
          <div class="viewer-content">
            <div v-if="user.onlineTime" class="viewer-online">{{ user.onlineTime }}</div>
            <div class="viewer-tags">
              <div v-for="tag in user.tags" :key="tag" class="viewer-tag">{{ tag }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button class="unlock-all-btn" @click="$emit('openVip')">
      解锁全部访客
    </button>

    <!-- 查看对方资料弹窗 -->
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
            <div class="modal-subtitle">揭秘是谁来看过你</div>
          </div>
          <!-- 锁图标 -->
          <div class="modal-lock-icon">
            <div class="lock-bg">
              <v-icon size="28" color="white">mdi-lock-open-outline</v-icon>
            </div>
          </div>
        </div>
        
        <!-- 用户信息 -->
        <div class="modal-user-info" v-if="selectedUser">
          <div class="user-avatar-wrapper">
            <img :src="selectedUser.photo" class="user-avatar" :alt="selectedUser.nickname" />
            <ImageOverlay :opacity="0.3" :blur="3" :icon="null" class="avatar-overlay" />
            <div class="avatar-lock-badge">
              <v-icon size="10" color="white">mdi-lock</v-icon>
            </div>
          </div>
          <div class="user-detail-text">
            {{ selectedUser.tags?.[0] || '同城' }}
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
import { todayVisitors, yesterdayVisitors } from './data'
import ImageOverlay from '@/components/ImageOverlay.vue'

const router = useRouter()
const { showToast } = useToast()

// 弹窗状态
const showUnlockModal = ref(false)
const selectedUser = ref<any>(null)

// 打开弹窗
const openUnlockModal = (user: any) => {
  selectedUser.value = user
  showUnlockModal.value = true
}

// 关闭弹窗
const closeUnlockModal = () => {
  showUnlockModal.value = false
  selectedUser.value = null
}

// 只看TA
const viewOnlyTa = () => {
  closeUnlockModal()
  // 跳转到成家会员页面
  router.push({
    path: '/vip-membership',
    query: { from: 'recentViewers' }
  })
}

// 解锁全部
const unlockAll = () => {
  closeUnlockModal()
  // 跳转到成家会员页面
  router.push({
    path: '/vip-membership',
    query: { from: 'recentViewers' }
  })
}

defineEmits<{
  (e: 'openVip'): void
}>()

</script>

<style scoped>
.recent-viewers-section {
  padding: 16px;
  max-height: calc(100vh - 180px);
  overflow-y: auto;
  scrollbar-width: none;
}

.recent-viewers-section::-webkit-scrollbar {
  display: none;
}

.viewers-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 24px;
  padding: 16px 0;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #999;
}

.viewers-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.section-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.section-dot.today {
  background: #4CAF50;
}

.section-dot.yesterday {
  background: #999;
}

.section-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.section-help {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #999;
}

.viewers-grid {
  display: grid;
  gap: 12px;
}

.today-grid,
.yesterday-grid {
  grid-template-columns: repeat(2, 1fr);
}

.viewer-card {
  position: relative;
  aspect-ratio: 3/4;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.viewer-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.viewer-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.05) 0%,
    rgba(0, 0, 0, 0.1) 50%,
    rgba(0, 0, 0, 0.4) 100%
  );
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.viewer-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px;
  z-index: 2;
}

.viewer-new {
  font-size: 12px;
  font-weight: 700;
  color: #FFD700;
  margin-bottom: 4px;
}

.viewer-online {
  font-size: 13px;
  color: white;
  font-weight: 500;
  margin-bottom: 4px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.viewer-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.viewer-tag {
  font-size: 12px;
  color: white;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.unlock-all-btn {
  width: 100%;
  padding: 16px;
  background: #1a1a2e;
  color: white;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  margin-top: 8px;
  margin-bottom: 20px;
}

/* 解锁弹窗 */
.unlock-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.unlock-modal {
  width: 100%;
  max-width: 420px;
  background: linear-gradient(180deg, #e8f8f5 0%, #f5f5f5 100%);
  border-radius: 20px 20px 0 0;
  padding: 16px 20px 52px;
  position: relative;
  margin-bottom: 20px;
}

.modal-close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.8);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
}

.modal-close-btn:active {
  background: rgba(255, 255, 255, 1);
}

.modal-drag-bar {
  width: 40px;
  height: 4px;
  background: #ccc;
  border-radius: 2px;
  margin: 0 auto 20px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.modal-titles {
  flex: 1;
}

.modal-lock-icon {
  display: flex;
  justify-content: flex-end;
}

.lock-bg {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.modal-subtitle {
  font-size: 13px;
  color: #888;
}

.modal-user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8f9fa;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.user-avatar-wrapper {
  position: relative;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
}

.user-detail-text {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.avatar-lock-badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 18px;
  height: 18px;
  background: #4facfe;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  z-index: 2;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.action-btn-view {
  flex: 1;
  padding: 12px 16px;
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.action-btn-unlock {
  flex: 1;
  padding: 12px 16px;
  background: #1a1a2e;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
</style>
