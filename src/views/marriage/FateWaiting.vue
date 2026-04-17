<template>
  <div class="waiting-view">
    <div class="waiting-page">
      <div class="waiting-countdown-section">
        <div class="waiting-countdown-label">下次推荐</div>
        <div class="waiting-countdown-timer">
          <span class="waiting-countdown-num">{{ countdown.hours }}</span>
          <span class="waiting-countdown-sep">:</span>
          <span class="waiting-countdown-num">{{ countdown.minutes }}</span>
          <span class="waiting-countdown-sep">:</span>
          <span class="waiting-countdown-num">{{ countdown.seconds }}</span>
        </div>
      </div>

      <div class="waiting-feature-cards">
        <div class="waiting-main-card green-card" @click="goToBoost">
          <div class="waiting-card-icon">+1 +1</div>
          <div class="waiting-card-title">海量曝光</div>
          <div class="waiting-card-desc">访客、喜欢即刻飙升</div>
          <div class="waiting-card-users">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop" class="waiting-mini-avatar" />
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=50&h=50&fit=crop" class="waiting-mini-avatar" />
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop" class="waiting-mini-avatar" />
          </div>
        </div>
        <div class="waiting-side-cards">
          <div class="waiting-side-card yellow-card" @click="goToVipMembership">
            <div class="waiting-side-title">更多嘉宾</div>
            <div class="waiting-side-desc">也许缘分就在其中</div>
            <div class="waiting-side-users">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" class="waiting-side-avatar" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop" class="waiting-side-avatar" />
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=40&h=40&fit=crop" class="waiting-side-avatar" />
            </div>
          </div>
          <div class="waiting-side-card pink-waiting-card" @click="$emit('manualMatch')">
            <div class="waiting-side-title">人工牵线</div>
            <div class="waiting-side-desc">真实 安全 无婚托</div>
            <div class="waiting-side-icon">💑</div>
          </div>
        </div>
      </div>

      <div class="waiting-quick-entries">
        <div class="waiting-entry" @click.prevent="$emit('likedPeople')">
          <div class="waiting-entry-icon pink-entry">❤️</div>
          <div class="waiting-entry-name">喜欢的人</div>
        </div>
        <div class="waiting-entry" @click.prevent="$emit('compatiblePeople')">
          <div class="waiting-entry-icon yellow-entry">💫</div>
          <div class="waiting-entry-name">合拍的人</div>
        </div>
        <div class="waiting-entry" @click="showDevModal = true">
          <div class="waiting-entry-icon green-entry">▶️</div>
          <div class="waiting-entry-name">恋爱课程</div>
        </div>
      </div>

      <div class="waiting-dynamics">
        <div class="waiting-dynamics-header">
          <div class="waiting-dynamics-title">
            <span class="waiting-title-icon">🏘️</span><span>家园动态</span>
          </div>
          <div class="waiting-dynamics-more" @click="$emit('moreDynamics')">查看更多 ></div>
        </div>
        <div class="waiting-dynamics-list">
          <div class="waiting-dynamics-item" v-for="(item, index) in dynamics" :key="index" @click="$emit('viewDynamic', item)">
            <div class="waiting-dynamics-user">
              <img :src="item.avatar" class="waiting-dynamics-avatar" :alt="item.nickname" />
              <div class="waiting-dynamics-info">
                <div class="waiting-dynamics-name-row">
                  <span class="waiting-dynamics-name">{{ item.nickname }}</span>
                  <span class="waiting-dynamics-gender">{{ item.gender }}</span>
                </div>
                <div class="waiting-dynamics-meta">{{ item.age }} · {{ item.location }} · {{ item.occupation }}</div>
              </div>
              <button class="waiting-follow-btn" :class="{ following: item.isFollowing }" @click.stop="toggleFollow(item)">
                {{ item.isFollowing ? '已关注' : '关注' }}
              </button>
            </div>
            <div class="waiting-dynamics-content">{{ item.content }}</div>
            <div class="waiting-dynamics-images" v-if="item.images && item.images.length">
              <img v-for="(img, idx) in item.images" :key="idx" :src="img" class="waiting-dynamics-img" />
            </div>
            <div class="waiting-dynamics-footer">
              <span class="waiting-dynamics-time">{{ item.time }}发布</span>
              <span class="waiting-dynamics-tag" @click.stop="$emit('dynamicTag', item.tag)">{{ item.tag }} ></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 开发中弹窗 -->
    <div v-if="showDevModal" class="dev-modal-overlay" @click.self="showDevModal = false">
      <div class="dev-modal">
        <div class="dev-modal-icon">🚧</div>
        <div class="dev-modal-title">功能开发中</div>
        <div class="dev-modal-desc">恋爱课程功能正在紧张开发中，敬请期待！</div>
        <button class="dev-modal-btn" @click="showDevModal = false">知道了</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCountdown } from './composables/useCountdown'
import { useToast } from '@/utils/toast'
import { waitingDynamics } from './data'
import type { WaitingDynamic } from './types'

const router = useRouter()
const countdown = useCountdown()
const { showToast } = useToast()

// 开发中弹窗显示状态
const showDevModal = ref(false)

defineEmits<{
  (e: 'back'): void
  (e: 'reject'): void
  (e: 'sendNote'): void
  (e: 'like'): void
  (e: 'massExposure'): void
  (e: 'moreGuests'): void
  (e: 'manualMatch'): void
  (e: 'likedPeople'): void
  (e: 'compatiblePeople'): void
  (e: 'moreDynamics'): void
  (e: 'viewDynamic', item: WaitingDynamic): void
  (e: 'dynamicTag', tag: string): void
}>()

const dynamics = waitingDynamics

const toggleFollow = (item: WaitingDynamic) => {
  item.isFollowing = !item.isFollowing
  showToast(item.isFollowing ? `已关注 ${item.nickname}` : `已取消关注`)
}

// 跳转到boost页面
const goToBoost = () => {
  router.push('/boost')
}

// 跳转到vip-membership页面
const goToVipMembership = () => {
  router.push('/vip-membership')
}

onMounted(() => {
  countdown.start()
})

defineExpose({ countdown })
</script>

<style scoped>
.waiting-view { min-height: calc(100vh - 120px); background: linear-gradient(180deg, #fff9f0 0%, #ffffff 30%); padding: 16px; }
.waiting-page { background: linear-gradient(180deg, #fffbf5 0%, #ffffff 30%); min-height: calc(100vh - 180px); padding-bottom: 100px; }

.waiting-countdown-section { background: linear-gradient(135deg, #ffb347 0%, #ffcc80 100%); border-radius: 16px; padding: 20px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 15px rgba(255,179,71,0.3); }
.waiting-countdown-label { font-size: 18px; font-weight: 600; color: white; }
.waiting-countdown-timer { display: flex; align-items: center; gap: 4px; }
.waiting-countdown-num { background: white; color: #ff9800; font-size: 20px; font-weight: 700; padding: 6px 10px; border-radius: 8px; min-width: 36px; text-align: center; }
.waiting-countdown-sep { color: white; font-size: 18px; font-weight: 600; }

.waiting-feature-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
.waiting-main-card { border-radius: 16px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; min-height: 160px; cursor: pointer; position: relative; overflow: hidden; }
.waiting-main-card:active { transform: scale(0.98); }
.green-card { background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%); }
.waiting-card-icon { font-size: 24px; font-weight: 700; color: #2e7d32; margin-bottom: 8px; }
.waiting-card-title { font-size: 20px; font-weight: 600; color: #2e7d32; }
.waiting-card-desc { font-size: 13px; color: #4caf50; margin-top: 4px; }
.waiting-card-users { display: flex; margin-top: 12px; }
.waiting-mini-avatar { width: 32px; height: 32px; border-radius: 50%; border: 2px solid white; margin-left: -8px; object-fit: cover; }
.waiting-mini-avatar:first-child { margin-left: 0; }

.waiting-side-cards { display: flex; flex-direction: column; gap: 8px; }
.waiting-side-card { flex: 1; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; justify-content: center; cursor: pointer; position: relative; overflow: hidden; }
.waiting-side-card:active { transform: scale(0.98); }
.yellow-card { background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%); }
.yellow-card .waiting-side-title { color: #f57c00; }
.yellow-card .waiting-side-desc { color: #ffb74d; }
.pink-waiting-card { background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%); }
.pink-waiting-card .waiting-side-title { color: #c2185b; }
.pink-waiting-card .waiting-side-desc { color: #f06292; }
.waiting-side-title { font-size: 16px; font-weight: 600; }
.waiting-side-desc { font-size: 12px; margin-top: 4px; }
.waiting-side-users { display: flex; margin-top: 8px; }
.waiting-side-avatar { width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; margin-left: -6px; object-fit: cover; }
.waiting-side-avatar:first-child { margin-left: 0; }
.waiting-side-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 28px; }

.waiting-quick-entries { display: flex; justify-content: space-around; background: white; border-radius: 16px; padding: 16px; margin-bottom: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
.waiting-entry { display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; }
.waiting-entry:active { opacity: 0.7; }
.waiting-entry-icon { width: 56px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 28px; }
.pink-entry { background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%); }
.yellow-entry { background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%); }
.green-entry { background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%); }
.waiting-entry-name { font-size: 13px; color: #666; }

.waiting-dynamics { background: white; border-radius: 16px; padding: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
.waiting-dynamics-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.waiting-dynamics-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; color: #333; }
.waiting-title-icon { font-size: 20px; }
.waiting-dynamics-more { font-size: 14px; color: #999; cursor: pointer; }
.waiting-dynamics-list { display: flex; flex-direction: column; gap: 16px; }
.waiting-dynamics-item { padding-bottom: 16px; border-bottom: 1px solid #f5f5f5; cursor: pointer; }
.waiting-dynamics-item:last-child { border-bottom: none; padding-bottom: 0; }
.waiting-dynamics-user { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.waiting-dynamics-avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
.waiting-dynamics-info { flex: 1; }
.waiting-dynamics-name-row { display: flex; align-items: center; gap: 6px; }
.waiting-dynamics-name { font-size: 15px; font-weight: 600; color: #333; }
.waiting-dynamics-gender { font-size: 14px; color: #ff6b9d; }
.waiting-dynamics-meta { font-size: 12px; color: #999; margin-top: 2px; }
.waiting-follow-btn { background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%); color: white; border: none; padding: 6px 16px; border-radius: 16px; font-size: 13px; cursor: pointer; }
.waiting-follow-btn.following { background: #f5f5f5; color: #999; }
.waiting-dynamics-content { font-size: 14px; color: #666; line-height: 1.6; margin-bottom: 12px; }
.waiting-dynamics-images { display: flex; gap: 8px; margin-bottom: 12px; }
.waiting-dynamics-img { width: 100px; height: 100px; border-radius: 8px; object-fit: cover; }
.waiting-dynamics-footer { display: flex; justify-content: space-between; align-items: center; }
.waiting-dynamics-time { font-size: 12px; color: #999; }
.waiting-dynamics-tag { font-size: 13px; color: #ff6b9d; cursor: pointer; }

.note-text {
  color: white;
  font-size: 12px;
  font-weight: 600;
}

/* 开发中弹窗 */
.dev-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.dev-modal {
  background: white;
  border-radius: 20px;
  padding: 32px 24px;
  text-align: center;
  max-width: 280px;
  width: 100%;
  animation: modalScale 0.3s ease;
}

@keyframes modalScale {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.dev-modal-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.dev-modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.dev-modal-desc {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
  margin-bottom: 24px;
}

.dev-modal-btn {
  background: linear-gradient(135deg, #07c160 0%, #10b981 100%);
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;
}

.dev-modal-btn:active {
  opacity: 0.9;
}
</style>
