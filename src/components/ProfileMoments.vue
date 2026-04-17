<template>
  <div class="profile-moments">
    <!-- 用户动态列表 -->
    <div v-if="userMoments.length > 0" class="moments-list">
      <div v-for="(moment, index) in userMoments" :key="index" class="moment-card">
        <!-- 动态头部：用户头像和昵称 -->
        <div class="moment-header">
          <img :src="user?.avatar || (moment as any).avatar" class="moment-avatar" :alt="user?.nickname">
          <span class="moment-nickname">{{ user?.nickname || (moment as any).nickname }}</span>
        </div>

        <!-- 动态内容 -->
        <div class="moment-content-text">{{ moment.content }}</div>

        <!-- 动态图片/视频 -->
        <div v-if="moment.images && moment.images.length > 0" class="moment-media">
          <div v-for="(img, imgIndex) in moment.images" :key="imgIndex" class="media-wrapper">
            <img :src="img" class="media-image" />
            <!-- 视频播放按钮 -->
            <div v-if="(moment as any).isVideo" class="play-button">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
                <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.5)"/>
                <polygon points="10,8 16,12 10,16" fill="white"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- 动态底部操作栏 -->
        <div class="moment-actions">
          <!-- Yo 私信按钮 -->
          <button class="action-btn yo-btn" @click="sendYo(moment)">
            <span class="yo-icon">Yo</span>
            <span class="yo-text">私信</span>
          </button>

          <!-- 评论 -->
          <button class="action-btn" @click.stop="onComment(moment)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span class="action-count">{{ moment.comments || 3 }}</span>
          </button>

          <!-- 点赞 -->
          <button class="action-btn" :class="{ liked: (moment as any).isLiked }" @click="toggleLike(moment)">
            <div class="circle-icon small">
              <svg width="12" height="12" viewBox="0 0 24 24" :fill="(moment as any).isLiked ? '#f59e0b' : 'none'" :stroke="(moment as any).isLiked ? '#f59e0b' : 'currentColor'" stroke-width="1.5">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
              </svg>
            </div>
            <span class="action-count" :class="{ liked: (moment as any).isLiked }">{{ (moment as any).likes || 19 }}</span>
          </button>
        </div>
      </div>

      <div class="no-more">没有更多动态了</div>
    </div>

    <!-- 空状态 -->
    <div v-else class="empty-moments">
      <div class="empty-icon">📭</div>
      <div class="empty-text">还没有发布动态</div>
      <button class="post-moment-btn" @click="$emit('goToPost')">发布第一条动态</button>
    </div>

    <!-- Yo 私信弹窗 -->
    <div class="yo-message-modal-overlay" v-if="showYoModal" @click="closeYoModal">
      <div class="yo-message-modal-content" @click.stop>
        <!-- 头部：用户信息区 -->
        <div class="yo-message-header">
          <!-- 左侧：圆形头像 -->
          <img :src="selectedUser?.avatar || user?.avatar" class="yo-message-avatar" alt="avatar" />
          
          <!-- 中间：用户信息 -->
          <div class="yo-message-user-info">
            <div class="yo-message-username">{{ selectedUser?.nickname || user?.nickname || '南湘' }}</div>
            <div class="yo-message-meta">
              <span class="yo-message-age">{{ selectedUser?.age || 29 }}岁</span>
              <span class="yo-message-school">{{ selectedUser?.school || '韩山师范学院' }}</span>
            </div>
          </div>
          
          <!-- 右上角：Yo Logo + 关闭按钮 -->
          <div class="yo-message-header-right">
            <span class="yo-message-logo">Yo</span>
            <button class="yo-message-close" @click="closeYoModal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- 悄悄话编辑区 -->
        <div class="yo-message-input-area">
          <textarea
            v-model="yoMessageText"
            class="yo-message-textarea"
            :maxlength="maxYoLength"
            placeholder="写点什么..."
          ></textarea>
          <div class="yo-message-char-count">{{ yoMessageText.length }}/{{ maxYoLength }}</div>
        </div>
        
        <!-- 功能与付费区 -->
        <div class="yo-message-payment-area">
          <div class="yo-message-payment-left">
            <div class="yo-message-coin">
              <span class="coin-icon">💰</span>
              <span class="coin-text">成家币</span>
              <span class="coin-number">100</span>
            </div>
            <div class="yo-message-hint">私信直达，配对率翻倍</div>
          </div>
          <button class="yo-message-send-btn" @click="sendYoMessage">
            发送小纸条
          </button>
        </div>
        
        <!-- 底部 VIP 引导 -->
        <div class="yo-message-vip-banner" @click="goToVIP">
          <span class="vip-badge">VIP</span>
          <span class="vip-text">开通会员，每天免费送1个悄悄话</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { User } from '@/data/user-profile'

const router = useRouter()

const props = defineProps<{
  user: User | null
}>()

const emit = defineEmits<{
  'goToPost': []
}>()

// Yo 弹窗相关状态
const showYoModal = ref(false)
const yoMessageText = ref('')
const selectedUser = ref<any>(null)
const maxYoLength = 80

// 模拟动态数据（结合用户信息和图片样式）
const userMoments = computed(() => {
  // 如果用户有动态数据则使用，否则使用模拟数据
  if (props.user?.moments && props.user.moments.length > 0) {
    return props.user.moments.map((m, index) => ({
      ...m,
      id: index + 1,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    }))
  }

  // 模拟数据（参考图片中的样式）
  return [
    {
      id: 1,
      nickname: props.user?.nickname || 'Min',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '下班解压的邪修大法~',
      images: [
        'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop', // 城市天际线图片
      ],
      isVideo: true,
      comments: 3,
      likes: 19,
      isLiked: false,
    },
    {
      id: 2,
      nickname: props.user?.nickname || 'Min',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '电量满格\n周末充电成功🌱',
      images: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', // 山景云海图片
      ],
      isVideo: false,
      comments: 3,
      likes: 19,
      isLiked: true,
    },
  ]
})

// 发送 Yo 私信 - 打开弹窗
const sendYo = (moment: any) => {
  selectedUser.value = {
    avatar: moment.avatar || props.user?.avatar,
    nickname: moment.nickname || props.user?.nickname,
    age: moment.age || 29,
    school: moment.school || '韩山师范学院'
  }
  yoMessageText.value = ''
  showYoModal.value = true
}

// 关闭弹窗
const closeYoModal = () => {
  showYoModal.value = false
  yoMessageText.value = ''
  selectedUser.value = null
}

// 发送消息
const sendYoMessage = () => {
  if (!yoMessageText.value.trim()) {
    alert('请输入内容')
    return
  }
  console.log('发送消息给:', selectedUser.value?.nickname, '内容:', yoMessageText.value)
  closeYoModal()
}

// 跳转到 VIP 页面
const goToVIP = () => {
  console.log('跳转到 VIP 开通页面')
}

// 评论 - 跳转到帖子详情页
const onComment = (moment: any) => {
  console.log('点击评论按钮, moment:', moment, 'id:', moment.id)
  if (moment.id) {
    const path = `/post/${moment.id}`
    console.log('跳转到:', path)
    router.push(path)
  } else {
    console.warn('moment.id 不存在，无法跳转')
  }
}

// 点赞/取消点赞
const toggleLike = (moment: any) => {
  moment.isLiked = !moment.isLiked
  moment.likes += moment.isLiked ? 1 : -1
}
</script>

<style scoped>
.profile-moments {
  padding: 16px 16px 100px;
  background: #f5f5f5;
  min-height: 100vh;
}

/* 动态列表 */
.moments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 动态卡片 */
.moment-card {
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

/* 动态头部 */
.moment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.moment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.moment-nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

/* 动态内容 */
.moment-content-text {
  font-size: 15px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 12px;
  white-space: pre-line;
}

/* 动态媒体 */
.moment-media {
  margin-bottom: 16px;
  border-radius: 12px;
  overflow: hidden;
}

.media-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  background: #f0f0f0;
}

.media-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视频播放按钮 */
.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  transition: transform 0.2s;
}

.play-button:hover {
  transform: translate(-50%, -50%) scale(1.1);
}

/* 动态操作栏 */
.moment-actions {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  pointer-events: auto;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #666;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.2s;
  pointer-events: auto;
  position: relative;
  z-index: 10;
}

.action-btn:hover {
  background: #f5f5f5;
}

.action-btn svg {
  width: 20px;
  height: 20px;
  pointer-events: none;
}

/* Yo 按钮特殊样式 */
.yo-btn {
  color: #667eea;
}

.yo-icon {
  font-size: 13px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.yo-text {
  font-size: 14px;
}

.action-count {
  font-size: 14px;
  color: #666;
}

.action-count.liked {
  color: #f59e0b;
}

.action-btn.liked {
  color: #f59e0b;
}

/* 没有更多 */
.no-more {
  text-align: center;
  padding: 24px;
  color: #999;
  font-size: 14px;
}

/* 空状态 */
.empty-moments {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 15px;
  color: #999;
  margin-bottom: 20px;
}

.post-moment-btn {
  padding: 12px 24px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  cursor: pointer;
}

/* Yo 私信弹窗 - 新设计 */
.yo-message-modal-overlay {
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

.yo-message-modal-content {
  background: white;
  border-radius: 24px 24px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 24px 20px 32px;
  animation: slideUp 0.3s ease;
}

/* 头部：用户信息区 */
.yo-message-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.yo-message-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f0f0f0;
  margin-right: 12px;
}

.yo-message-user-info {
  flex: 1;
}

.yo-message-username {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.yo-message-meta {
  display: flex;
  gap: 8px;
  font-size: 13px;
  color: #999;
}

.yo-message-header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.yo-message-logo {
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-style: italic;
  letter-spacing: -1px;
}

.yo-message-close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 悄悄话编辑区 */
.yo-message-input-area {
  position: relative;
  margin-bottom: 20px;
}

.yo-message-textarea {
  width: 100%;
  min-height: 120px;
  padding: 16px;
  padding-bottom: 36px;
  border: 2px solid #a78bfa;
  border-radius: 16px;
  font-size: 15px;
  color: #333;
  background: #fafafa;
  resize: none;
  outline: none;
  box-sizing: border-box;
  transition: all 0.2s;
}

.yo-message-textarea:focus {
  border-color: #8b5cf6;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}

.yo-message-char-count {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 12px;
  color: #999;
}

/* 功能与付费区 */
.yo-message-payment-area {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 16px;
  background: #f8f7ff;
  border-radius: 16px;
}

.yo-message-payment-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.yo-message-coin {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.coin-icon {
  font-size: 18px;
}

.coin-number {
  color: #8b5cf6;
  font-weight: 700;
}

.yo-message-hint {
  font-size: 12px;
  color: #999;
}

.yo-message-send-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.yo-message-send-btn:active {
  transform: scale(0.98);
}

/* VIP 引导区 */
.yo-message-vip-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: #f0fdf4;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.yo-message-vip-banner:hover {
  background: #dcfce7;
}

.vip-badge {
  padding: 2px 8px;
  background: #07c160;
  color: white;
  font-size: 11px;
  font-weight: 700;
  border-radius: 4px;
}

.vip-text {
  font-size: 13px;
  color: #07c160;
  font-weight: 500;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
</style>
