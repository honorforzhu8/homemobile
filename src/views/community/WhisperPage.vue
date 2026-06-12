<template>
  <div class="whisper-page">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">发私信</h1>
    </div>

    <div class="content" v-if="user">
      <div class="user-info">
        <img :src="user.avatar" :alt="user.nickname" class="user-avatar">
        <div class="user-meta">
          <div class="user-name">{{ user.nickname }}</div>
          <div class="user-detail">{{ user.meta }}</div>
        </div>
      </div>

      <div class="message-input-section">
        <textarea
          v-model="messageContent"
          class="message-textarea"
          placeholder="说点什么..."
          rows="5"
        ></textarea>
        <div class="remaining-count">今日剩余 {{ remainingCount }} 次</div>
      </div>

      <button class="send-btn" :disabled="!messageContent.trim() || remainingCount <= 0" @click="sendMessage">
        发送
      </button>
    </div>

    <div class="empty-state" v-else>
      <div class="empty-text">用户不存在</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserProfile } from '@/composables/useUserProfile'

const router = useRouter()
const route = useRoute()

const userId = computed(() => Number(route.query.userId))
const { user } = useUserProfile(userId)

const messageContent = ref('')
const remainingCount = ref(1)

const goBack = () => router.push('/community')

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const sendMessage = () => {
  if (!messageContent.value.trim() || remainingCount.value <= 0) return
  
  showToast(`已向 ${user.value?.nickname} 发送悄悄话`)
  remainingCount.value--
  goBack()
}
</script>

<style scoped>
.whisper-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: white;
}

.back-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.title {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  margin-right: 36px;
}

.content {
  padding: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  background: white;
  padding: 16px;
  border-radius: 12px;
}

.user-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
}

.user-meta {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.user-detail {
  font-size: 14px;
  color: #999;
}

.message-input-section {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.message-textarea {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  resize: none;
  font-family: inherit;
}

.remaining-count {
  text-align: right;
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.send-btn {
  width: 100%;
  padding: 14px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
}

.empty-text {
  font-size: 16px;
  color: #999;
}
</style>
