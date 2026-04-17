<template>
  <div class="note-message-list-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="nav-back" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <span class="nav-title">小纸条消息</span>
      <button class="nav-filter" @click="showFilter">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>

    <!-- 消息列表 -->
    <div class="message-list">
      <div
        v-for="msg in noteMessages"
        :key="msg.id"
        class="message-item"
        @click="openChat(msg)"
      >
        <img :src="msg.avatar" class="message-avatar" />
        <div class="message-content">
          <div class="message-header">
            <span class="message-name">{{ msg.name }}</span>
            <span class="message-time">{{ msg.time }}</span>
          </div>
          <div class="message-preview">
            <span class="reply-icon">↩</span>
            <span class="preview-text">{{ msg.content }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

interface NoteMessage {
  id: number
  name: string
  avatar: string
  content: string
  time: string
}

const noteMessages: NoteMessage[] = [
  {
    id: 1,
    name: '柠檬茶一',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    content: '冒昧的问一下你是什么专业？觉得你...',
    time: '昨天 11:51',
  },
  // 可以添加更多小纸条消息
]

function goBack() {
  router.back()
}

function showFilter() {
  showToast('筛选功能即将上线')
}

function openChat(msg: NoteMessage) {
  // 跳转到私聊页面，传递用户信息和纸条内容
  router.push({
    name: 'PrivateMessage',
    params: {
      id: msg.id,
    },
    query: {
      name: msg.name,
      avatar: msg.avatar,
      content: msg.content,
      time: msg.time,
    }
  })
}
</script>

<style scoped lang="scss">
.note-message-list-page {
  min-height: 100vh;
  background: #fff;
}

// 顶部导航栏
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-back,
.nav-filter {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
}

.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

// 消息列表
.message-list {
  padding: 0 16px;
}

.message-item {
  display: flex;
  padding: 16px 0;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;

  &:active {
    background: #f9f9f9;
  }
}

.message-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.message-content {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.message-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.message-preview {
  display: flex;
  align-items: center;
  gap: 6px;
}

.reply-icon {
  font-size: 14px;
  color: #999;
}

.preview-text {
  font-size: 14px;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
