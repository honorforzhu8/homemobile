<template>
  <div class="history-page">
    <!-- 顶部导航 -->
    <div class="header">
      <div class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </div>
      <div class="header-tabs">
        <div class="tab" :class="{ active: activeTab === 'search' }" @click="activeTab = 'search'">觅缘回看</div>
        <div class="tab" :class="{ active: activeTab === 'featured' }" @click="activeTab = 'featured'">精选回看</div>
      </div>
      <div class="placeholder"></div>
    </div>

    <!-- 成家回看内容 -->
    <div v-if="activeTab === 'search'" class="history-content">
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
            <img :src="user.avatar" class="user-avatar" :alt="user.nickname" />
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

    <!-- 精选回看内容 -->
    <div v-else class="history-content">
      <div v-for="(group, index) in featuredHistoryGroups" :key="index" class="history-group">
        <div class="group-header">
          <div class="group-title">
            <span class="indicator" :class="{ today: group.isToday, yesterday: group.isYesterday }"></span>
            <span class="title-text">{{ group.title }}</span>
          </div>
        </div>
        <div class="user-list">
          <div v-for="user in group.users" :key="user.id" class="user-item" @click="viewUser(user)">
            <img :src="user.avatar" class="user-avatar" :alt="user.nickname" />
            <div class="user-info">
              <div class="user-name">{{ user.nickname }}</div>
              <div class="user-detail">{{ user.age }}岁 · {{ user.height }}</div>
              <div class="user-school">{{ user.school }}</div>
            </div>
            <button class="gift-btn featured-gift-btn" @click.stop="sendGift(user)">
              <svg t="1775442901660" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="16220" width="22" height="22">
                <path d="M400.4 314.7c14.7-45.2 45.2-82.8 80.5-113.3-37-25.4-74-42.1-101.3-52.3 9.8 24.7 15.7 58.1 2.7 96.1-2.7 7.8-6.4 16.4-10.3 25.4-12.5 28.8-28 64.6-28.1 112.8-0.1 34.5 10.6 62.6 31.6 83.6 13.6 13.5 30 22.8 46.5 29.2-5-6.2-10.1-13.4-14.8-21.7-16.8-30.5-31.8-82.9-6.8-159.8z" fill="#FDCDE1" p-id="16221"></path>
                <path d="M646.7 473c20.1-21.6 28.9-50.8 26.2-86.8-3.4-46.2-15.2-66.9-27.7-88.9-6.5-11.4-13.1-23.2-18.5-38.1-14.3-40.3-7.3-78.6 3.3-106.7-61.1 27-166.5 85-195.2 173.5-39 120.1 33.3 165.1 36.4 166.9 0.4 0.2 0.7 0.4 1.1 0.7 16.7 11.5 43.6 18.3 71.9 18.3 42.2 0 79.6-14.2 102.5-38.9zM510.7 178c23.7-17 48.1-31.2 70.3-42.5l-37.3-33.1c-48.2 13.4-78.7 27.2-96.4 36.9 19.7 10.1 41.1 22.6 62.5 38 0.3 0.2 0.6 0.4 0.9 0.7z" fill="#FDCDE1" p-id="16222"></path>
                <path d="M737.6 686.6c-2.9-5.2-8.2-8.7-14.2-9.2-17.5-1.6-34.3-2.4-49.8-2.4-64.2 0-111.6 13.6-141.4 40.5V547.9c4 0.2 8 0.4 12 0.4 52.2 0 99.3-18.4 129.1-50.5 26.8-28.9 39.2-68.4 35.8-114.2-4-54.4-19.1-80.8-32.3-104.1-6-10.5-11.6-20.4-15.8-32.4-21.3-59.9 22.1-117.7 22.5-118.3 4.9-6.3 5.1-15 0.5-21.5s-12.8-9.3-20.4-6.9c-2.5 0.8-20.9 6.8-47.1 18.2l-56.2-49.9c-4.6-4-10.8-5.5-16.7-4-83.7 22.1-122.3 46.2-135.9 56.4-4-1.7-40.8-14.9-49.2-17.3-16.4-4.7-20.3-5.9-27.1-2.3-5.1 2.6-8.6 7.4-9.6 13s0.7 11.3 4.6 15.5c0.4 0.4 41.3 45.3 21.4 103.5-2.2 6.5-5.5 14-9.3 22.7-13.1 30.2-31 71.4-31.1 127.2-0.1 44.6 14.1 81.4 42.3 109.4 45.8 45.6 112.7 53.1 146 53.8v113.1c-29.5-29.4-78.3-44.3-145.4-44.3-15.5 0-32.3 0.8-49.8 2.4-6 0.5-11.3 4-14.2 9.2-2.9 5.2-3.1 11.5-0.5 16.9 48.2 98.1 102.7 147.8 162 147.9 19.5 0 35.8-5.7 47.9-12v165c0 10 8.1 18.2 18.2 18.2 10 0 18.2-8.1 18.2-18.2V841.3c11.6 5.5 26.5 10 43.9 10 59.2 0 113.7-49.7 162-147.9 2.7-5.3 2.6-11.6-0.4-16.8z" fill="#E66978" p-id="16223"></path>
                <path d="M489.6 741c-6.9 5.2-21.9 14.5-41.6 14.5-39.2 0-79.2-35.6-116.7-103.3 6.6-0.3 13-0.4 19.2-0.4 61.2 0 104.4 13.7 125.1 39.6 15 18.9 15 40 14 49.6z" fill="#FFD976" p-id="16224"></path>
                <path d="M543.7 102.3l37.3 33.1c-22.2 11.3-46.6 25.5-70.3 42.5-0.3-0.2-0.6-0.5-0.9-0.7-21.4-15.4-42.9-27.9-62.5-38 17.7-9.7 48.2-23.4 96.4-36.9zM375.6 467.1c-21.1-20.9-31.7-49.1-31.6-83.6 0.1-48.2 15.6-84 28.1-112.8 3.9-9.1 7.6-17.6 10.3-25.4 13-38 7.1-71.5-2.7-96.1 27.3 10.2 64.2 26.9 101.3 52.3-35.3 30.5-65.8 68.2-80.5 113.3-25 76.8-10 129.3 7 159.8 4.7 8.4 9.7 15.6 14.8 21.7-16.8-6.5-33.2-15.8-46.7-29.2z" fill="#FFAEBF" p-id="16225"></path>
                <path d="M472.4 493.6c-0.4-0.3-0.7-0.4-1.1-0.7-3.1-1.9-75.4-46.9-36.4-166.9 28.8-88.5 134.2-146.5 195.2-173.5-10.6 28.1-17.7 66.3-3.3 106.7 5.3 15 12 26.7 18.5 38.1 12.5 21.9 24.2 42.7 27.7 88.9 2.7 36-6.1 65.2-26.2 86.8-23 24.7-60.3 38.9-102.5 38.9-28.3 0-55.2-6.9-71.9-18.3z" fill="#FFAEBF" p-id="16226"></path>
                <path d="M576.1 815c-19.7 0-34.8-9.3-41.6-14.5-1-9.7-1-30.8 14.1-49.6 20.6-25.9 63.9-39.6 125.1-39.6 6.2 0 12.6 0.1 19.2 0.4C655.4 779.4 615.3 815 576.1 815z" fill="#FFD976" p-id="16227"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 解锁回看历史按钮 -->
    <div class="unlock-section">
      <button class="unlock-btn" @click="unlockHistory">
        解锁回看历史
      </button>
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
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'
import WhisperModal from '@/components/WhisperModal.vue'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

const activeTab = ref('search')

// 根据路由参数切换标签
onMounted(() => {
  const tabParam = route.query.tab as string
  if (tabParam === 'featured') {
    activeTab.value = 'featured'
  }
})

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

// 精选回看数据
const featuredHistoryGroups = [
  {
    title: '今日',
    isToday: true,
    viewCount: 3,
    likeCount: 0,
    users: [
      {
        id: 101,
        nickname: '雪饼',
        age: 28,
        height: '166cm',
        school: '浙江大学',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
      },
      {
        id: 102,
        nickname: 'cleo',
        age: 35,
        height: '165cm',
        school: '蒂尔堡大学',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      },
      {
        id: 103,
        nickname: 'Jelly',
        age: 27,
        height: '162cm',
        school: '布里斯托大学',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      },
    ],
  },
  {
    title: '昨日',
    isYesterday: true,
    viewCount: 2,
    likeCount: 0,
    users: [
      {
        id: 104,
        nickname: '安安_🦄',
        age: 29,
        height: '163cm',
        school: '墨尔本大学',
        avatar: 'https://images.unsplash.com/photo-1501854140801-50d016989b86?w=200&h=200&fit=crop',
      },
      {
        id: 105,
        nickname: 'jas 66',
        age: 30,
        height: '165cm',
        school: '浙江传媒学院',
        avatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
      },
    ],
  },
]

const goBack = () => {
  // 返回到首页，并带上标记自动切换到精选标签
  router.push({
    path: '/home',
    query: { tab: 'featured' }
  })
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

const unlockHistory = () => {
  router.push('/vip-membership')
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

.header-tabs {
  display: flex;
  gap: 24px;
}

.tab {
  font-size: 16px;
  color: #999;
  padding: 8px 4px;
  cursor: pointer;
  position: relative;
  font-weight: 500;
}

.tab.active {
  color: #333;
  font-weight: 600;
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: #4cd964;
  border-radius: 2px;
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

/* 精选回看列表样式 */
.user-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-list .user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.user-list .user-item:active {
  background: #f5f5f5;
}

.user-list .user-avatar {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
}

.user-list .user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-list .user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.user-list .user-detail {
  font-size: 13px;
  color: #666;
}

.user-school {
  font-size: 13px;
  color: #999;
}

.gift-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffe4ec;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s;
}

.gift-btn:active {
  transform: scale(0.95);
}

.gift-btn svg {
  color: #ff6b81;
}

/* 解锁按钮 */
.unlock-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
}

.unlock-btn {
  width: 100%;
  background: #2d3a4a;
  color: white;
  font-size: 16px;
  font-weight: 500;
  padding: 16px;
  border-radius: 28px;
  border: none;
  cursor: pointer;
}

.unlock-btn:active {
  opacity: 0.9;
}

/* 充值成家币弹窗样式由 CoinRechargeModal 组件提供 */
</style>
