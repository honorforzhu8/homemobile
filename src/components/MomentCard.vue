<template>
  <div class="moment-item">
    <!-- 用户头部信息 -->
    <div class="moment-header">
      <img :src="moment.avatar" class="user-avatar" :alt="moment.nickname" @click="$emit('user-click', moment.userId)" />
      <div class="user-info">
        <div class="user-name-row">
          <span class="user-name">{{ moment.nickname }}</span>
          <span v-if="moment.gender" class="gender-icon">
            <svg v-if="moment.gender === 'female'" width="14" height="14" viewBox="0 0 24 24" fill="#ff6b9d">
              <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
            </svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="#4a90d9">
              <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
            </svg>
          </span>
          <span v-if="moment.isLiked" class="liked-tag">已喜欢</span>
        </div>
        <div class="user-meta">{{ moment.meta }}</div>
      </div>
      <button 
        class="follow-btn" 
        :class="{ following: moment.isFollowing }"
        @click="handleFollowClick"
      >
        {{ moment.isFollowing ? '已关注' : '关注' }}
      </button>
      <button class="more-btn" @click="$emit('more', moment)">⋮</button>

    <!-- 取消关注确认弹窗 -->
    <div v-if="showUnfollowModal" class="unfollow-modal-overlay" @click="cancelUnfollow">
      <div class="unfollow-modal" @click.stop>
        <div class="unfollow-modal-title">确定取消关注？</div>
        <div class="unfollow-modal-actions">
          <button class="unfollow-btn-cancel" @click="cancelUnfollow">取消</button>
          <button class="unfollow-btn-confirm" @click="confirmUnfollow">确定</button>
        </div>
      </div>
    </div>
    </div>

    <!-- 动态内容 -->
    <div class="moment-content">
      <!-- 搭子类型标签 -->
      <div v-if="moment.partnerType" class="partner-type-row">
        <div class="partner-type-tag">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          <span>{{ moment.partnerType }}</span>
        </div>
        <button class="post-same-btn" @click="$emit('post-same')">
          <span>我也要发</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      </div>

      <!-- 活动标签 -->
      <div v-if="moment.activity" class="activity-tag" @click="$emit('activity', moment.activity)">
        <span class="activity-name">{{ moment.activity.name }}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </div>

      <!-- 长文本展开/收起 -->
      <div v-if="moment.content" class="content-text-wrapper" @click="$emit('comment', moment)">
        <p class="content-text" :class="{ 'line-clamp': canExpand && !moment.isExpanded && isLongContent(moment.content) }">
          {{ moment.content }}
        </p>
        <button 
          v-if="canExpand && isLongContent(moment.content)" 
          class="expand-btn" 
          @click="toggleExpand"
        >
          {{ moment.isExpanded ? '收起' : '... 全部' }}
        </button>
      </div>

      <!-- 图片区域 -->
      <div v-if="moment.images && moment.images.length > 0" class="image-area">
        <div v-if="moment.images.length === 1" class="single-image">
          <img 
            :src="moment.images[0]" 
            class="moment-image"
            @click="$emit('preview-image', moment.images, 0)"
          />
        </div>
        <div v-else class="image-grid" :class="`grid-${Math.min(moment.images.length, 6)}`">
          <img 
            v-for="(img, imgIndex) in moment.images.slice(0, 6)" 
            :key="imgIndex"
            :src="img" 
            class="moment-image"
            @click="$emit('preview-image', moment.images, imgIndex)"
          />
        </div>
      </div>

      <!-- 活跃状态 -->
      <div v-if="moment.activeStatus" class="active-status">{{ moment.activeStatus }}</div>

      <!-- 话题标签 -->
      <div v-if="moment.topic" class="topic-tag" @click="$emit('topic-click', moment.topic)">
        <span class="topic-hash">#</span>
        <span class="topic-name">{{ moment.topic.name }}</span>
        <span class="topic-arrow">›</span>
      </div>
    </div>

    <!-- 互动按钮 -->
    <div class="moment-actions">
      <YoMessageBtnGroup @click="$emit('message', moment)" />
      <button class="action-btn comment-btn" @click="$emit('comment', moment)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
        <span>{{ moment.comments }}</span>
      </button>
      <button class="action-btn like-btn" :class="{ liked: moment.isLiked }" @click="$emit('like', moment)">
        <div class="circle-icon small">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
          </svg>
        </div>
        <span>{{ moment.likes }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Moment } from '@/data/community'
import YoMessageBtnGroup from '@/components/YoMessageBtnGroup.vue'

const props = defineProps<{
  moment: Moment
  showExpand?: boolean
}>()

// 默认显示展开按钮
const canExpand = props.showExpand !== false

const emit = defineEmits<{
  'user-click': [userId: number]
  'follow': [moment: Moment]
  'more': [moment: Moment]
  'like': [moment: Moment]
  'comment': [moment: Moment]
  'yo': [moment: Moment]
  'message': [moment: Moment]
  'preview-image': [images: string[], index: number]
  'topic-click': [topic: { name: string }]
  'activity': [activity: { name: string }]
  'post-same': []
}>()

// 取消关注确认弹窗状态
const showUnfollowModal = ref(false)
const pendingUnfollowMoment = ref<Moment | null>(null)

// 处理关注按钮点击
const handleFollowClick = () => {
  if (props.moment.isFollowing) {
    // 已关注状态，显示确认弹窗
    pendingUnfollowMoment.value = props.moment
    showUnfollowModal.value = true
  } else {
    // 未关注状态，直接关注
    emit('follow', props.moment)
  }
}

// 确认取消关注
const confirmUnfollow = () => {
  if (pendingUnfollowMoment.value) {
    emit('follow', pendingUnfollowMoment.value)
  }
  showUnfollowModal.value = false
  pendingUnfollowMoment.value = null
}

// 取消关闭弹窗
const cancelUnfollow = () => {
  showUnfollowModal.value = false
  pendingUnfollowMoment.value = null
}

const isLongContent = (content: string): boolean => {
  return content.length > 60 || content.split('\n').length > 3
}

const toggleExpand = () => {
  // 通过 emit 通知父组件修改 isExpanded
  emit('like', { ...props.moment, isExpanded: !props.moment.isExpanded } as Moment)
}
</script>

<style scoped>
.moment-item {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.moment-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  border: 2px solid #f0f0f0;
}

.user-info {
  flex: 1;
  min-width: 0;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.user-name {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.gender-icon {
  display: flex;
  align-items: center;
}

.liked-tag {
  font-size: 11px;
  color: #ff6b9d;
  background: #ffe4ec;
  padding: 2px 6px;
  border-radius: 4px;
}

.user-meta {
  font-size: 12px;
  color: #666;
}

.follow-btn {
  padding: 5px 12px;
  border-radius: 14px;
  border: 1px solid #e0e0e0;
  background: white;
  color: #333;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.follow-btn:hover {
  background: #f5f5f5;
  border-color: #ccc;
}

.follow-btn.following {
  background: #e0e0e0;
  color: #333;
  border-color: #d0d0d0;
}

.follow-btn.following:hover {
  background: #ff4d4f;
  color: white;
  border-color: #ff4d4f;
}

.more-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: none;
  color: #ccc;
  font-size: 16px;
  cursor: pointer;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.more-btn:hover {
  background: #f5f5f5;
  color: #999;
}

.moment-content {
  margin-left: 56px;
}

.content-text-wrapper {
  margin-bottom: 12px;
}

.content-text {
  font-size: 15px;
  color: #1a1a1a;
  line-height: 1.7;
  margin: 0;
  white-space: pre-line;
}

.content-text.line-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.expand-btn {
  padding: 0;
  margin-top: 4px;
  background: none;
  border: none;
  color: #07c160;
  font-size: 14px;
  cursor: pointer;
}

.partner-type-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.partner-type-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #f0f7f0;
  border-radius: 16px;
  font-size: 14px;
  color: #07c160;
}

.post-same-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: none;
  border: none;
  color: #999;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.post-same-btn:hover {
  color: #666;
}

.activity-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: #f0f0f0;
  border-radius: 16px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  margin-bottom: 12px;
}

.activity-name {
  color: #333;
}

.image-area {
  margin-bottom: 12px;
}

.single-image {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}

.single-image .moment-image {
  width: 100%;
  height: auto;
  max-height: 400px;
  object-fit: cover;
  border-radius: 12px;
  cursor: pointer;
}

.image-grid {
  display: grid;
  gap: 4px;
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(2, 1fr); }
.grid-5, .grid-6 { grid-template-columns: repeat(3, 1fr); }

.image-grid .moment-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
}

.active-status {
  font-size: 13px;
  color: #999;
  margin-bottom: 12px;
}

.topic-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #07c160;
  cursor: pointer;
  margin-bottom: 12px;
  font-weight: 500;
}

.topic-hash {
  color: #07c160;
}

.topic-name {
  color: #333;
}

.topic-arrow {
  color: #999;
}

.moment-actions {
  display: flex;
  margin-left: 56px;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: none;
  background: none;
  color: #999;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: rgba(153, 153, 153, 0.1);
}

.action-btn.liked {
  color: #ff6b9d;
}

.action-btn svg {
  stroke: currentColor;
}

/* 取消关注确认弹窗 */
.unfollow-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.unfollow-modal {
  background: white;
  border-radius: 12px;
  padding: 24px;
  width: 280px;
  text-align: center;
}

.unfollow-modal-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 24px;
}

.unfollow-modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.unfollow-btn-cancel {
  padding: 10px 32px;
  border: 1px solid #e0e0e0;
  background: white;
  color: #333;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.unfollow-btn-cancel:hover {
  background: #f5f5f5;
}

.unfollow-btn-confirm {
  padding: 10px 32px;
  border: none;
  background: #07c160;
  color: white;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.unfollow-btn-confirm:hover {
  background: #06ad56;
}
</style>
