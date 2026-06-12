<template>
  <div class="history-page">
    <!-- 顶部导航 -->
    <div class="header">
      <div class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </div>
      <div class="header-title">觅缘回看</div>
      <div class="placeholder"></div>
    </div>

    <!-- 成家回看内容 -->
    <div class="history-content">
      <!-- 认证提示横幅 -->
      <div class="auth-banner">
        <div class="auth-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="7" width="18" height="13" rx="2" fill="#4cd964" stroke="#4cd964"/>
            <path d="M16 11V5a4 4 0 00-8 0v6" stroke="white"/>
            <circle cx="12" cy="15" r="1.5" fill="white"/>
          </svg>
        </div>
        <div class="auth-text">
          <div class="auth-title">完善认证后将会把你推荐给她们，匹配成</div>
          <div class="auth-subtitle">功率将显著提高</div>
        </div>
        <div class="auth-btn" @click="goVerify">立即认证</div>
      </div>

      <!-- 按日期分组的用户列表 -->
      <div v-for="(group, index) in searchHistoryGroups" :key="index" class="history-group">
        <div class="group-header">
          <div class="group-title">
            <span class="indicator" :class="{ today: group.isToday }"></span>
            <span class="title-text">{{ group.title }}</span>
          </div>
        </div>
        <div class="user-grid">
          <div v-for="user in group.users" :key="user.id" class="user-card" @click="viewUser(user)">
            <img :src="user.avatar" :class="['user-avatar', { 'blur-avatar': user.nickname !== 'Min' }]" :alt="user.nickname" />
            <div class="user-overlay">
              <div class="user-info">
                <div class="user-name">{{ user.nickname }}</div>
                <div class="user-detail">{{ user.age }}岁 · {{ user.height }}</div>
              </div>
            </div>
            <div class="yo-btn" @click.stop="openYoModal(user)">
              <span>Yo</span>
            </div>
          </div>
        </div>
      </div>
    </div>



    <!-- Yo弹窗 -->
    <WhisperModal
      v-model:visible="showYoModal"
      :user="yoTargetUser"
      :remaining-count="remainingCount"
      @send="sendYo"
    />

    <!-- 充值成家币弹窗 -->
    <CoinRechargeModal
      v-model="showCoinRechargeModal"
      :consume="100"
      :balance="34"
      tip-text="脱单快人一步，你的心动将被ta优先看见"
      :user-avatar="selectedGiftUser?.avatar"
      :packages="coinPackages"
      @confirm="onRechargeConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import WhisperModal from '@/components/WhisperModal.vue'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'

const router = useRouter()
const { showToast } = useToast()



// 成家回看数据
const searchHistoryGroups = [
  {
    title: '今天',
    isToday: true,
    recommendCount: 1,
    likeCount: 0,
    dislikeCount: 1,
    users: [
      {
        id: 1,
        nickname: 'Min',
        age: 34,
        height: '160cm',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      },
    ],
  },
  {
    title: '2026-03-06',
    recommendCount: 13,
    likeCount: 0,
    dislikeCount: 13,
    users: [
      {
        id: 2,
        nickname: '小雅',
        age: 28,
        height: '165cm',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
      },
      {
        id: 3,
        nickname: '诗涵',
        age: 26,
        height: '168cm',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      },
      {
        id: 4,
        nickname: '小橙子',
        age: 27,
        height: '168cm',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
      },
    ],
  },
]



const goBack = () => {
  router.push('/')
}

const goVerify = () => {
  router.push('/verify')
}

const viewUser = (user: any) => {
  showToast(`查看 ${user.nickname} 的详情`)
}

// Yo弹窗相关
const showYoModal = ref(false)
const yoTargetUser = ref<any>(null)
const remainingCount = ref(1)

const openYoModal = (user: any) => {
  yoTargetUser.value = user
  showYoModal.value = true
}

const sendYo = (content: string) => {
  if (!content.trim()) {
    showToast('请输入消息内容')
    return
  }
  if (remainingCount.value <= 0) {
    showToast('今日发送次数已用完')
    return
  }

  showToast(`悄悄话已发送给 ${yoTargetUser.value?.nickname}！`)
  remainingCount.value--

  setTimeout(() => {
    showYoModal.value = false
  }, 1000)
}

// 充值成家币弹窗相关
const showCoinRechargeModal = ref(false)
const selectedGiftUser = ref<any>(null)
const coinPackages = [
  { id: 1, coin: 500, price: 52, tag: '低价特惠' },
  { id: 2, coin: 1000, price: 99, tag: '尝新首选', gift: 10 },
  { id: 3, coin: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true },
]

const sendGift = (user: any) => {
  selectedGiftUser.value = user
  showCoinRechargeModal.value = true
}

const onRechargeConfirm = (packageId: number) => {
  const pkg = coinPackages.find(p => p.id === packageId)
}
</script>

<style scoped>
.history-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 100px;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.placeholder {
  width: 40px;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

/* 内容区域 */
.history-content {
  padding: 12px;
}

/* 认证提示横幅 */
.auth-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(90deg, #e8f5e9 0%, #f1f8e9 100%);
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 16px;
}

.auth-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.auth-text {
  flex: 1;
}

.auth-title {
  font-size: 13px;
  color: #333;
  line-height: 1.4;
}

.auth-subtitle {
  font-size: 13px;
  color: #333;
}

.auth-btn {
  background: #4cd964;
  color: white;
  font-size: 13px;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: 16px;
  cursor: pointer;
  flex-shrink: 0;
}

/* 历史分组 */
.history-group {
  margin-bottom: 20px;
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 6px;
}

.indicator {
  width: 4px;
  height: 16px;
  background: #999;
  border-radius: 2px;
}

.indicator.today {
  background: #4cd964;
}

.indicator.yesterday {
  background: #52c41a;
}

.title-text {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.group-stats {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: #666;
}

.stat-item {
  font-size: 13px;
  color: #666;
}

.divider {
  color: #ddd;
}

/* 用户卡片网格 */
.user-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.user-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 3/4;
  cursor: pointer;
  background: #ddd;
}

.user-card .user-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blur-avatar {
  filter: blur(4px);
}

.user-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40px 12px 12px;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
}

.user-info {
  color: white;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.user-detail {
  font-size: 12px;
  opacity: 0.9;
}

.yo-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
  transition: all 0.2s;
}

.yo-btn:active {
  transform: scale(0.95);
}

.yo-btn span {
  color: white;
  font-size: 12px;
  font-weight: 700;
}

/* 悄悄话弹窗样式由 WhisperModal 组件提供 */

/* 充值成家币弹窗样式由 CoinRechargeModal 组件提供 */
</style>
