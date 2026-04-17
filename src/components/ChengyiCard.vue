<template>
  <div class="chengyi-card">
    <!-- 用户头部 -->
    <div class="chengyi-header">
      <img :src="post.avatar" class="user-avatar" :alt="post.name" @click="$emit('profile', post.userId)" />
      <div class="user-info">
        <div class="user-name-row">
          <span class="user-name">{{ post.name }}</span>
          <span v-if="post.gender" class="gender-icon">
            <svg v-if="post.gender === 'female'" width="14" height="14" viewBox="0 0 24 24" fill="#ff6b9d">
              <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
            </svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="#4a90d9">
              <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
            </svg>
          </span>
        </div>
        <div class="user-meta">{{ post.meta }}</div>
      </div>
      <button class="follow-btn" :class="{ following: post.isFollowing }" @click="$emit('follow', post)">
        {{ post.isFollowing ? '已关注' : '关注' }}
      </button>
    </div>

    <!-- 内容 -->
    <div class="chengyi-content">
      <div class="content-text-wrapper">
        <p class="content-text" :class="{ 'line-clamp': !post.isExpanded && isLong }">
          {{ post.content }}
        </p>
        <button v-if="isLong" class="expand-btn" @click="$emit('expand', post)">
          {{ post.isExpanded ? '收起' : '... 全部' }}
        </button>
      </div>

      <!-- 图片 -->
      <ImageGrid v-if="post.images?.length" :images="post.images" @preview="(imgs, idx) => $emit('preview', imgs, idx)" />

      <div v-if="post.activeStatus" class="active-status">{{ post.activeStatus }}</div>
    </div>

    <!-- 操作栏 -->
    <div class="chengyi-actions">
      <div class="action-left">
        <div class="action-item" :class="{ liked: post.isLiked }" @click="$emit('like', post)">
          <svg width="18" height="18" viewBox="0 0 24 24" :fill="post.isLiked ? '#ef4444' : 'none'" :stroke="post.isLiked ? '#ef4444' : '#666'" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span>{{ post.likes }}</span>
        </div>
        <div class="action-item" @click="$emit('comment', post)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <span>{{ post.comments }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ChengyiPost } from '@/types'
import ImageGrid from './ImageGrid.vue'

const props = defineProps<{
  post: ChengyiPost
}>()

defineEmits<{
  profile: [userId: number]
  follow: [post: ChengyiPost]
  expand: [post: ChengyiPost]
  like: [post: ChengyiPost]
  comment: [post: ChengyiPost]
  preview: [images: string[], index: number]
}>()

const isLong = computed(() => props.post.content.length > 60 || props.post.content.split('\n').length > 3)
</script>

<style scoped>
.chengyi-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}

.chengyi-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  flex-shrink: 0;
}

.user-info { flex: 1; min-width: 0; }

.user-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 2px;
}

.user-name {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.gender-icon { display: flex; align-items: center; }

.user-meta {
  font-size: 12px;
  color: #999;
}

.follow-btn {
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid #3b82f6;
  color: #3b82f6;
  background: transparent;
  cursor: pointer;
  white-space: nowrap;
}
.follow-btn.following {
  background: #f0f9ff;
  color: #64748b;
  border-color: #e2e8f0;
}

.content-text-wrapper { margin-bottom: 10px; }

.content-text {
  font-size: 14px;
  line-height: 1.6;
  color: #333;
  white-space: pre-wrap;
  margin: 0;
}

.content-text.line-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.expand-btn {
  background: none;
  border: none;
  color: #3b82f6;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  margin-top: 4px;
}

.active-status {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.chengyi-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  margin-top: 12px;
}

.action-left { display: flex; gap: 20px; }

.action-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
}

.action-item.liked { color: #ef4444; }
</style>
