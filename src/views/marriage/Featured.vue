<template>
  <div class="featured-section">
    <div class="featured-list">
      <div
        v-for="(user, index) in featuredUsers"
        :key="index"
        class="featured-card"
        @click="viewUserDetail(user)"
      >
        <img :src="user.photo" class="featured-img" :alt="user.nickname" />
        <div class="featured-overlay">
          <div class="featured-info">
            <div class="featured-name">{{ user.nickname }} {{ user.age }}岁</div>
            <div class="featured-school">{{ user.school }} · {{ user.income }}</div>
          </div>
        </div>
        <button class="featured-gift-btn" @click.stop="sendGift(user)">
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

      <div class="view-more-banner" @click="showViewMoreModal = true">
        <div class="banner-content">
          <div class="banner-text">
            <div class="banner-title">查看更多精选嘉宾💖</div>
            <div class="banner-subtitle">从今天开始，让故事发生</div>
          </div>
          <button class="view-more-btn">立即查看</button>
        </div>
      </div>
    </div>

    <!-- 查看更多弹窗 -->
    <div v-if="showViewMoreModal" class="view-more-modal-overlay" @click="showViewMoreModal = false">
      <div class="view-more-modal" @click.stop>
        <button class="close-btn" @click="showViewMoreModal = false">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="#666" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="modal-header">
          <h3 class="modal-title">查看更多精选嘉宾</h3>
          <p class="modal-subtitle">- 从今天开始，让故事发生 -</p>
        </div>
        <div class="featured-avatars">
          <div class="avatar-item">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" alt="嘉宾1" />
          </div>
          <div class="avatar-item">
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop" alt="嘉宾2" />
          </div>
          <div class="avatar-item">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" alt="嘉宾3" />
          </div>
        </div>
        <div class="package-options">
          <div
            v-for="pkg in viewMorePackages"
            :key="pkg.id"
            class="package-card"
            :class="{ active: selectedPackage === pkg.id }"
            @click="selectedPackage = pkg.id"
          >
            <div class="package-coin">
              <span class="coin-icon">🪙</span>
              <span class="coin-count">{{ pkg.coin }}</span>
            </div>
            <div class="package-count">{{ pkg.count }}<span class="unit">位</span></div>
            <div class="package-label">精选嘉宾</div>
          </div>
        </div>
        <button class="confirm-btn" @click="confirmViewMore">
          多看{{ selectedPackageCount }}位精选 ({{ selectedPackageCoin }}🪙)
        </button>
      </div>
    </div>

    <!-- 充值成家币弹窗 -->
    <CoinRechargeModal
      v-model="showCoinRechargeModal"
      :consume="100"
      :balance="34"
      tip-text="脱单快人一步，你的心动将被ta优先看见"
      :user-avatar="selectedGiftUser?.photo"
      :packages="coinPackages"
      @confirm="onRechargeConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import { featuredUsers, users } from './data'
import type { FeaturedUser, UserData } from './types'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'

const router = useRouter()
const { showToast } = useToast()

const showViewMoreModal = ref(false)
const selectedPackage = ref(1)
const viewMorePackages = [
  { id: 1, coin: 200, count: 10 },
  { id: 2, coin: 400, count: 20 },
  { id: 3, coin: 1000, count: 50 },
]
const selectedPackageCount = computed(() => viewMorePackages.find(p => p.id === selectedPackage.value)?.count || 10)
const selectedPackageCoin = computed(() => viewMorePackages.find(p => p.id === selectedPackage.value)?.coin || 200)

const showCoinRechargeModal = ref(false)
const selectedGiftUser = ref<FeaturedUser | null>(null)
const coinPackages = [
  { id: 1, coin: 500, price: 52, tag: '低价特惠' },
  { id: 2, coin: 1000, price: 99, tag: '尝新首选', gift: 10 },
  { id: 3, coin: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true },
]

const viewUserDetail = (user: FeaturedUser) => {
  // 优先使用精确关联的 userId 直接跳转，并标记来源为精选
  if (user.userId) {
    // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
    sessionStorage.removeItem(`match_user_${user.userId}`)
    router.push(`/user/${user.userId}?source=featured`)
    return
  }
  // 降级：在 marriage/data.ts 的 users 数组中按昵称查找
  const fullUser = users.find((u: UserData) => u.nickname === user.nickname)
  if (fullUser) {
    // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
    sessionStorage.removeItem(`match_user_${fullUser.id}`)
    router.push(`/user/${fullUser.id}?source=featured`)
  } else {
    showToast(`查看 ${user.nickname} 的详情`)
  }
}

const sendGift = (user: FeaturedUser) => {
  selectedGiftUser.value = user
  showCoinRechargeModal.value = true
}

const confirmViewMore = () => {
  const pkg = viewMorePackages.find(p => p.id === selectedPackage.value)
  if (pkg) {
    showToast(`成功购买${pkg.count}位精选嘉宾查看权限`)
    showViewMoreModal.value = false
  }
}

const onRechargeConfirm = (packageId: number) => {
  const pkg = coinPackages.find(p => p.id === packageId)
  if (pkg) {
    showToast(`成功充值 ${pkg.coin} 成家币`)
  }
}
</script>

<style scoped>
.featured-section {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 0 16px 100px;
  max-height: calc(100vh - 180px);
  overflow-y: auto;
  scrollbar-width: none;
}

.featured-section::-webkit-scrollbar {
  display: none;
}

.featured-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.featured-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.featured-card:hover {
  transform: scale(1.01);
}

.featured-img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  display: block;
}

.featured-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 60px 16px 16px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
}

.featured-info {
  color: white;
}

.featured-name {
  font-size: 20px;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.featured-school {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

.featured-gift-btn {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.2s;
}

.featured-gift-btn:hover {
  transform: scale(1.1);
}

.view-more-banner {
  background: linear-gradient(135deg, #fff5f0 0%, #ffe8e0 100%);
  border-radius: 16px;
  padding: 20px;
  margin-top: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  cursor: pointer;
}

.banner-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.banner-title {
  font-size: 16px;
  font-weight: 600;
  color: #5c3d2e;
  margin-bottom: 6px;
}

.banner-subtitle {
  font-size: 13px;
  color: #8b6f5c;
}

.view-more-btn {
  background: linear-gradient(135deg, #6b4423 0%, #8b5a3e 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(107, 68, 35, 0.3);
}

/* 弹窗公共样式 */
.view-more-modal-overlay,
.coin-recharge-modal-overlay {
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
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.view-more-modal,
.coin-recharge-modal {
  background: linear-gradient(180deg, #fff8f5 0%, #ffffff 100%);
  border-radius: 24px 24px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 24px 20px 32px;
  position: relative;
  animation: slideUp 0.3s ease;
}

.coin-recharge-modal {
  background: white;
  padding: 20px 20px 32px;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.view-more-modal .close-btn,
.coin-recharge-modal .close-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.view-more-modal .modal-header {
  text-align: center;
  margin-bottom: 24px;
  padding-top: 8px;
}

.view-more-modal .modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.view-more-modal .modal-subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.featured-avatars {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 28px;
}

.featured-avatars .avatar-item {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-left: -16px;
}

.featured-avatars .avatar-item:first-child {
  margin-left: 0;
}

.featured-avatars .avatar-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.package-options {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 28px;
}

.package-card {
  flex: 1;
  max-width: 110px;
  background: white;
  border: 2px solid #f0f0f0;
  border-radius: 16px;
  padding: 16px 12px;
  text-align: center;
  cursor: pointer;
}

.package-card.active {
  border-color: #ff8c42;
  background: linear-gradient(180deg, #fff8f0 0%, #ffffff 100%);
  box-shadow: 0 4px 16px rgba(255, 140, 66, 0.15);
}

.package-card .package-coin {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #ff8c42 0%, #ffa726 100%);
  padding: 4px 10px;
  border-radius: 12px;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

.package-card .coin-icon {
  font-size: 12px;
}

.package-card .coin-count {
  font-size: 13px;
  font-weight: 600;
  color: white;
}

.package-card .package-count {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

.package-card .package-count .unit {
  font-size: 14px;
  font-weight: 400;
  color: #666;
  margin-left: 2px;
}

.package-card .package-label {
  font-size: 12px;
  color: #999;
}

.view-more-modal .confirm-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%);
  color: white;
  font-size: 16px;
  font-weight: 500;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(26, 26, 46, 0.3);
}
</style>
