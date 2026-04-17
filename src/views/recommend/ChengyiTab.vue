<template>
  <div class="chengyi-section">
    <!-- 诚意帖列表 -->
    <div class="moments-list">
      <MomentCard
        v-for="(moment, index) in moments"
        :key="index"
        :moment="moment"
        @user-click="goToUserProfile"
        @follow="toggleFollow"
        @more="onMore"
        @like="onToggleLike"
        @comment="onComment"
        @yo="onYo"
        @message="onMessageUser"
        @preview-image="previewImage"
        @topic-click="onTopicClick"
        @activity="onActivity"
        @post-same="onPostSame"
      />
    </div>

    <!-- 发布按钮 -->
    <button class="publish-btn" @click="onPublish">
      <span class="plus-icon">+</span>
    </button>

    <!-- 更多操作弹窗 -->
    <MoreModal
      :visible="showMoreModal"
      :moment="selectedMoment"
      @close="closeMoreModal"
      @share="onShare"
      @follow="onFollowFromModal"
      @hide="onHideMoment"
      @report="onReport"
    />

    <!-- Yo弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showYoModal"
      :user="currentYoUser"
      :remaining-count="remainingYoCount"
      @send="submitYo"
    />

    <!-- 发布弹窗 -->
    <PublishModal
      :visible="showPublishModal"
      @close="closePublishModal"
      @submit="submitPublish"
      @remove-image="removePublishImage"
      @select-topic="togglePublishTopic"
    />

    <!-- 私信弹窗（使用WhisperModal） -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MomentCard from '@/components/MomentCard.vue'
import MoreModal from '@/components/MoreModal.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import PublishModal from '@/components/PublishModal.vue'
import {
  globalData,
  initData,
  fetchChengyiPosts,
  toggleChengyiLike,
  toggleChengyiFollow,
  type ChengyiPost,
} from '@/services/dataService'

const router = useRouter()
const emit = defineEmits<{
  toast: [msg: string]
}>()

const showToast = (msg: string) => {
  emit('toast', msg)
}

// 初始化数据
onMounted(() => {
  initData()
})

// 从全局数据获取诚意帖列表
const moments = computed(() => globalData.chengyiPosts)

// ==================== 弹窗状态 ====================
const showMoreModal = ref(false)
const selectedMoment = ref<ChengyiPost | null>(null)
const showYoModal = ref(false)
const currentYoUser = ref<{ avatar: string; nickname: string; meta?: string } | null>(null)
const remainingYoCount = ref(1)
const showPublishModal = ref(false)

// ==================== 事件处理 ====================
const goToUserProfile = (userId: number) => {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

const toggleFollow = async (moment: ChengyiPost) => {
  const wasFollowing = moment.isFollowing
  await toggleChengyiFollow(moment.userId)
  showToast(!wasFollowing ? '关注成功' : '已取消关注')
}

const onMore = (moment: ChengyiPost) => {
  selectedMoment.value = moment
  showMoreModal.value = true
}

const closeMoreModal = () => {
  showMoreModal.value = false
  selectedMoment.value = null
}

const onShare = () => {
  showToast('分享动态')
  closeMoreModal()
}

const onFollowFromModal = async () => {
  if (selectedMoment.value) {
    const wasFollowing = selectedMoment.value.isFollowing
    await toggleChengyiFollow(selectedMoment.value.userId)
    showToast(!wasFollowing ? '关注成功' : '已取消关注')
  }
  closeMoreModal()
}

const onHideMoment = () => {
  showToast('已屏蔽该用户动态')
  closeMoreModal()
}

const onReport = () => {
  showToast('举报已提交')
  closeMoreModal()
}

const onYo = (moment: ChengyiPost) => {
  currentYoUser.value = {
    avatar: moment.avatar,
    nickname: moment.nickname,
    meta: moment.meta,
  }
  showYoModal.value = true
}

const submitYo = (text: string) => {
  showToast(`已向 ${currentYoUser.value?.nickname} 发送: ${text}`)
  showYoModal.value = false
  currentYoUser.value = null
  remainingYoCount.value--
}

// 私信相关处理 - 使用WhisperModal
const onMessageUser = (moment: ChengyiPostWithNickname) => {
  currentYoUser.value = {
    avatar: moment.avatar,
    nickname: moment.nickname,
    meta: moment.meta,
  }
  showYoModal.value = true
}

const onComment = (moment: ChengyiPostWithNickname) => {
  router.push(`/post/${moment.id}`)
}

const onToggleLike = async (moment: ChengyiPost) => {
  const wasLiked = moment.isLiked
  await toggleChengyiLike(moment.id)
  showToast(!wasLiked ? '点赞成功' : '取消点赞')
}

const previewImage = (images: string[], index: number) => {
  showToast(`预览图片 ${index + 1}/${images.length}`)
}

const onTopicClick = (topic: { name: string } | number) => {
  if (typeof topic === 'number') {
    router.push(`/topic/${topic}`)
  } else {
    showToast(`查看话题: ${topic.name}`)
  }
}

const onActivity = (activity: { name: string }) => {
  showToast(`查看活动: ${activity.name}`)
}

const onPostSame = () => {
  showToast('发布同款')
}

const onShareSincere = () => {
  // 跳转到微信分享页面
  router.push('/wechat-share')
}

// ==================== 发布相关 ====================
const onPublish = () => {
  router.push('/publish')
}

const closePublishModal = () => {
  showPublishModal.value = false
}

const togglePublishTopic = (topic: string) => {
  console.log('Selected topic:', topic)
}

const removePublishImage = (index: number) => {
  console.log('Remove image:', index)
}

const submitPublish = (data: { content: string; images: string[]; topic: string }) => {
  // 创建新诚意贴
  const newPost: ChengyiPost = {
    id: Date.now(),
    userId: Date.now(),
    name: globalData.currentUser.nickname,
    avatar: globalData.currentUser.avatar,
    gender: 'male',
    isFollowing: false,
    meta: '刚刚发布',
    content: data.content,
    images: data.images,
    comments: 0,
    likes: 0,
    isLiked: false,
    isExpanded: false,
    activeStatus: '刚刚发布',
    topic: data.topic ? { name: data.topic } : undefined,
  }
  globalData.chengyiPosts.unshift(newPost)
  showPublishModal.value = false
  showToast('发布成功')
}
</script>

<style scoped>
.chengyi-section {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

/* 动态列表 */
.moments-list {
  padding: 8px;
}

/* 发布按钮 */
.publish-btn {
  position: fixed;
  right: 20px;
  bottom: 90px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #07c160;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.publish-btn:hover {
  transform: scale(1.05);
}

.plus-icon {
  font-weight: 300;
}

/* 私信弹窗样式 */
.message-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
}

.message-modal {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 20px;
}

.modal-header-new {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.user-info-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info-left .user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info-left .user-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-info-left .user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.user-info-left .user-detail {
  font-size: 13px;
  color: #999;
  margin: 0;
}

.yo-section {
  display: flex;
  align-items: center;
  gap: 6px;
}

.yo-title {
  font-size: 14px;
  color: #667eea;
  font-weight: 500;
}

.help-btn-small {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  color: #999;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.help-btn-small:hover {
  background: #e0e0e0;
  color: #666;
}

.message-input-wrapper {
  margin-bottom: 20px;
}

.message-textarea-new {
  width: 100%;
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 15px;
  resize: none;
  outline: none;
  box-sizing: border-box;
}

.message-textarea-new:focus {
  border-color: #667eea;
}

.input-actions-new {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.char-count-new {
  font-size: 13px;
  color: #999;
}

.modal-footer-new {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.remaining-info-new {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.remaining-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.remaining-text {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.remaining-desc-new {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.send-message-btn-new {
  padding: 12px 24px;
  background: #e0e0e0;
  color: #999;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: not-allowed;
  transition: all 0.2s;
}

.send-message-btn-new.active {
  background: #667eea;
  color: white;
  cursor: pointer;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
