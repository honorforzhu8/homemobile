<template>
  <div class="more-action-page">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">更多</h1>
    </div>

    <div class="action-list" v-if="moment">
      <div class="action-item" @click="onShare">
        <span class="action-icon">📤</span>
        <span class="action-text">分享动态</span>
      </div>
      <div class="action-item" @click="onFollow">
        <span class="action-icon">{{ moment.isFollowing ? '❌' : '➕' }}</span>
        <span class="action-text">{{ moment.isFollowing ? '取消关注' : '关注用户' }}</span>
      </div>
      <div class="action-item" @click="onHide">
        <span class="action-icon">🙈</span>
        <span class="action-text">屏蔽该用户</span>
      </div>
      <div class="action-item danger" @click="onReport">
        <span class="action-icon">🚨</span>
        <span class="action-text">举报</span>
      </div>
    </div>

    <div class="empty-state" v-else>
      <div class="empty-text">动态不存在</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useQueryClient } from '@tanstack/vue-query'
import { toggleFollow, type Moment } from '@/services/dataService'

const router = useRouter()
const route = useRoute()
const queryClient = useQueryClient()

const momentId = computed(() => Number(route.query.momentId))
const moment = computed<Moment | null>(() => {
  // 从缓存中获取动态数据
  const cachedData = queryClient.getQueryData(['moments'])
  if (cachedData) {
    const moments = cachedData as Moment[]
    return moments.find(m => m.userId === momentId.value) || null
  }
  return null
})

const goBack = () => router.push('/community')

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const onShare = () => {
  showToast('分享动态')
  goBack()
}

const onFollow = async () => {
  if (moment.value) {
    const wasFollowing = moment.value.isFollowing
    await toggleFollow(moment.value.userId)
    showToast(wasFollowing ? '已取消关注' : '关注成功')
  }
  goBack()
}

const onHide = () => {
  showToast('已屏蔽该用户动态')
  goBack()
}

const onReport = () => {
  router.push(`/community/report?momentId=${momentId.value}`)
}
</script>

<style scoped>
.more-action-page {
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

.action-list {
  margin-top: 12px;
  background: white;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
}

.action-item:active {
  background: #f5f5f5;
}

.action-item.danger {
  color: #ff4d4f;
}

.action-icon {
  font-size: 20px;
}

.action-text {
  font-size: 16px;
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
