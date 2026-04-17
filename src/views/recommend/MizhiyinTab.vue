<template>
  <div class="mizhiyin-section">
    <!-- 返回按钮 -->
    <div class="mizhiyin-back">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
    </div>

    <!-- 高山流水测评按钮 -->
    <div class="gaoshanliushui-banner" @click="router.push('/assessment?from=mizhiyin')">
      <div class="banner-icon">🌊</div>
      <div class="banner-content">
        <div class="banner-title">高山流水测评</div>
        <div class="banner-desc">寻找你的知音好友</div>
      </div>
      <v-icon class="banner-arrow" color="white">mdi-chevron-right</v-icon>
    </div>

    <div class="mizhiyin-header">
      <div class="mizhiyin-subtitle">发现志同道合的朋友，即刻交流</div>
    </div>
    <div class="mizhiyin-grid">
      <div
        v-for="photo in photos"
        :key="photo.id"
        class="mizhiyin-card"
        @click="goToUserProfile(photo.userId)"
      >
        <img :src="photo.url" :alt="photo.title" class="mizhiyin-img" />
        <div class="mizhiyin-overlay"></div>
        <div class="mizhiyin-top-tag">{{ photo.topTag || '感情观相合，超有缘' }}</div>
        <div class="mizhiyin-bottom-info">
          <div class="bottom-line1">{{ photo.bottomLine1 || photo.author }}</div>
          <div class="bottom-line2">{{ photo.bottomLine2 || photo.title }}</div>
        </div>
        <div class="mizhiyin-heart-btn" @click.stop="openCoinRechargeModal">
          <!-- 紫色郁金香 -->
          <svg width="22" height="22" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- 茎 -->
            <line x1="32" y1="50" x2="32" y2="64" stroke="#a259e8" stroke-width="3" stroke-linecap="round"/>
            <!-- 叶子左 -->
            <path d="M32 48 Q22 44 20 36 Q28 38 32 48Z" fill="#c084fc"/>
            <!-- 叶子右 -->
            <path d="M32 46 Q42 42 44 34 Q36 36 32 46Z" fill="#c084fc"/>
            <!-- 花瓣背层左 -->
            <ellipse cx="22" cy="26" rx="7" ry="13" transform="rotate(-18 22 26)" fill="#c084fc"/>
            <!-- 花瓣背层右 -->
            <ellipse cx="42" cy="26" rx="7" ry="13" transform="rotate(18 42 26)" fill="#c084fc"/>
            <!-- 花瓣中层左 -->
            <ellipse cx="25" cy="23" rx="6.5" ry="13" transform="rotate(-8 25 23)" fill="#a855f7"/>
            <!-- 花瓣中层右 -->
            <ellipse cx="39" cy="23" rx="6.5" ry="13" transform="rotate(8 39 23)" fill="#a855f7"/>
            <!-- 花瓣中心 -->
            <ellipse cx="32" cy="20" rx="7" ry="15" fill="#9333ea"/>
            <!-- 花蕊 -->
            <ellipse cx="32" cy="14" rx="3.5" ry="4" fill="#e9d5ff"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 充值成家币弹窗 -->
    <CoinRechargeModal
      v-model="showCoinRechargeModal"
      :consume="100"
      :balance="34"
      tip-text="找到志同道合的兄弟，一起打球、开黑、聊人生"
      :user-avatar="photos[0]?.url"
      :packages="coinPackages"
      @confirm="onRechargeConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Photo } from '@/types'
import { photosData } from '@/data/recommend'
import { useToast } from '@/utils/toast'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'

defineEmits<{
  toast: [msg: string]
  'photo-click': [photo: Photo]
  like: [photo: Photo]
  unlock: []
}>()

const router = useRouter()
const { showToast } = useToast()

const photos = ref<Photo[]>([...photosData])

// 充值弹窗相关
const showCoinRechargeModal = ref(false)

const coinPackages = [
  { id: 1, coin: 500, price: 52, tag: '低价特惠' },
  { id: 2, coin: 1000, price: 99, tag: '脱单首选', gift: 10 },
  { id: 3, coin: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true },
]

const openCoinRechargeModal = () => {
  showCoinRechargeModal.value = true
}

const onRechargeConfirm = (packageId: number) => {
  const pkg = coinPackages.find(p => p.id === packageId)
  if (pkg) {
    showToast(`成功充值 ${pkg.coin} 成家币`)
  }
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 跳转到用户个人主页
const goToUserProfile = (userId: number) => {
  router.push(`/user/profile/${userId}`)
}
</script>

<style scoped>
.mizhiyin-section { padding: 12px 0; }

.mizhiyin-back {
  padding: 0 16px 12px;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border: none;
  cursor: pointer;
}

.back-btn:active {
  opacity: 0.8;
}

/* 高山流水测评按钮 */
.gaoshanliushui-banner {
  display: flex;
  align-items: center;
  margin: 0 16px 16px;
  padding: 14px 16px;
  background: linear-gradient(135deg, #16a34a, #059669);
  border-radius: 14px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.gaoshanliushui-banner:active {
  transform: scale(0.98);
}
.banner-icon {
  font-size: 28px;
  margin-right: 12px;
}
.banner-content { flex: 1; }
.banner-title { font-size: 16px; font-weight: 600; color: white; }
.banner-desc { font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 2px; }
.banner-arrow { opacity: 0.8; }

.mizhiyin-header { padding: 0 16px 16px; }

.mizhiyin-count { display: flex; align-items: baseline; gap: 4px; }
.count-number { font-size: 26px; font-weight: 700; color: #1a1a1a; }
.count-text { font-size: 15px; color: #666; }

.mizhiyin-subtitle { font-size: 13px; color: #999; margin-top: 4px; }

.mizhiyin-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 0 16px;
}

.mizhiyin-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.mizhiyin-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.mizhiyin-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6));
}

.mizhiyin-top-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(255,255,255,0.9);
  color: #e8a020;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.mizhiyin-bottom-info {
  position: absolute;
  bottom: 40px;
  left: 10px;
  right: 10px;
}
.bottom-line1 { font-size: 13px; color: white; font-weight: 600; margin-bottom: 2px; }
.bottom-line2 { font-size: 11px; color: rgba(255,255,255,0.8); }

.mizhiyin-heart-btn {
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(147, 51, 234, 0.3);
}


</style>
