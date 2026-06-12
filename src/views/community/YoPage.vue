<template>
  <div class="yo-page">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">打招呼</h1>
    </div>

    <div class="content" v-if="user">
      <div class="user-info">
        <img :src="user.avatar" :alt="user.nickname" class="user-avatar">
        <div class="user-name">{{ user.nickname }}</div>
      </div>

      <div class="yo-input-section">
        <textarea
          v-model="yoText"
          class="yo-textarea"
          placeholder="打个招呼吧..."
          rows="4"
        ></textarea>
        <div class="remaining-count">剩余 {{ remainingCount }} 次</div>
      </div>

      <button class="submit-btn" :disabled="!yoText.trim() || remainingCount <= 0" @click="submitYo">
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

const yoText = ref('')
const remainingCount = ref(1)

const goBack = () => router.push('/community')

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const submitYo = () => {
  if (!yoText.value.trim() || remainingCount.value <= 0) return
  
  showToast(`已向 ${user.value?.nickname} 发送: ${yoText.value}`)
  remainingCount.value--
  goBack()
}
</script>

<style scoped>
.yo-page {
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
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 12px;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.yo-input-section {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.yo-textarea {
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

.submit-btn {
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

.submit-btn:disabled {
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
