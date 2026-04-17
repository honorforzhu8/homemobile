<template>
  <div class="official-message-detail">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">
        <span>家园小助手</span>
        <span class="official-badge">官方</span>
      </div>
      <div class="header-right"></div>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <v-progress-circular indeterminate color="primary" size="40" />
      <span class="loading-text">加载中...</span>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="isError" class="error-state">
      <v-icon size="48" color="#999">mdi-alert-circle-outline</v-icon>
      <span class="error-text">加载失败，请稍后重试</span>
      <button class="retry-btn" @click="refetch">重新加载</button>
    </div>

    <!-- 消息内容 -->
    <div v-else class="message-content" ref="messageContainer">
      <div v-for="(message, index) in messages" :key="message.id" class="message-item">
        <!-- 时间分隔线 -->
        <div v-if="showTimeDivider(index)" class="time-divider">
          {{ formatTime(message.time) }}
        </div>

        <!-- 官方消息 -->
        <div class="official-message">
          <div class="avatar-wrapper">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" class="official-avatar" alt="家园小助手" />
          </div>
          <div class="message-bubble">
            <div class="message-text" v-html="formatMessage(message.content)"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-actions">
      <button class="action-btn" @click="contactCustomerService">
        <v-icon size="18">mdi-headphones</v-icon>
        <span>联系客服</span>
      </button>
      <div class="divider"></div>
      <button class="action-btn" @click="viewCommunityRules">
        <v-icon size="18">mdi-file-document-outline</v-icon>
        <span>社区规则</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'

const router = useRouter()
const messageContainer = ref<HTMLElement | null>(null)

// 消息接口
interface OfficialMessage {
  id: number
  content: string
  time: string
  type: 'text' | 'link' | 'system'
}

// 模拟 API 获取官方消息
const fetchOfficialMessages = async (): Promise<OfficialMessage[]> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 600))

  return [
    {
      id: 1,
      content: '亲爱的村民，你好！邀你参与《隐私与曝光控制功能》问卷调查，感谢你抽出宝贵的时间填写这份问卷！<a href="/survey/privacy">前往填写>>></a>',
      time: '2026-03-30T11:48:00',
      type: 'link'
    },
    {
      id: 2,
      content: '购买的增值服务：成家币-500个已到账。已自动为您开具发票，可更新至最新版本并前往【我的/帮助与客服/发票中心】查看。',
      time: '2026-04-03T11:42:00',
      type: 'system'
    }
  ]
}

// 使用 Vue Query 获取数据
const { data: messages, isLoading, isError, refetch } = useQuery({
  queryKey: ['officialMessages'],
  queryFn: fetchOfficialMessages,
  staleTime: 5 * 60 * 1000,
  retry: 2
})

// 是否显示时间分隔线
const showTimeDivider = (index: number): boolean => {
  if (index === 0) return true
  if (!messages.value) return false
  
  const current = new Date(messages.value[index].time)
  const prev = new Date(messages.value[index - 1].time)
  
  // 如果两条消息间隔超过5分钟，显示时间分隔线
  return current.getTime() - prev.getTime() > 5 * 60 * 1000
}

// 格式化时间
const formatTime = (timeStr: string): string => {
  const date = new Date(timeStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  // 今天
  if (diff < 24 * 60 * 60 * 1000 && date.getDate() === now.getDate()) {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  
  // 昨天
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  if (date.getDate() === yesterday.getDate()) {
    return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  }
  
  // 其他日期
  return date.toLocaleString('zh-CN', { 
    month: '2-digit', 
    day: '2-digit', 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

// 格式化消息内容（处理链接）
const formatMessage = (content: string): string => {
  // 将文本中的链接转换为可点击的样式
  return content.replace(
    /<a href="([^"]+)">([^<]+)<\/a>/g,
    '<a href="$1" class="message-link" @click.prevent="handleLinkClick(\'$1\')">$2</a>'
  )
}

// 处理链接点击
const handleLinkClick = (url: string) => {
  if (url.startsWith('/')) {
    router.push(url)
  } else {
    window.open(url, '_blank')
  }
}

// 返回
const goBack = () => {
  router.back()
}

// 联系客服
const contactCustomerService = () => {
  router.push('/customer-service')
}

// 查看社区规则
const viewCommunityRules = () => {
  router.push('/community-rules')
}
</script>

<style scoped>
.official-message-detail {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.official-badge {
  background: #4caf50;
  color: white;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
}

.header-right {
  width: 36px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  flex: 1;
}

.loading-text {
  font-size: 14px;
  color: #666;
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  flex: 1;
}

.error-text {
  font-size: 14px;
  color: #666;
}

.retry-btn {
  padding: 10px 24px;
  background: #7c7cff;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 消息内容 */
.message-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.message-item {
  margin-bottom: 16px;
}

/* 时间分隔线 */
.time-divider {
  text-align: center;
  margin: 20px 0;
  font-size: 12px;
  color: #999;
}

/* 官方消息 */
.official-message {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.avatar-wrapper {
  flex-shrink: 0;
}

.official-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  background: #4caf50;
  padding: 2px;
}

.message-bubble {
  background: white;
  border-radius: 12px;
  padding: 12px 16px;
  max-width: calc(100% - 60px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.message-text {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.message-text :deep(.message-link) {
  color: #2196f3;
  text-decoration: none;
  font-weight: 500;
}

.message-text :deep(.message-link):hover {
  text-decoration: underline;
}

/* 底部操作栏 */
.bottom-actions {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 16px;
  background: white;
  border-top: 1px solid #f0f0f0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 24px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  color: #333;
}

.action-btn v-icon {
  color: #999;
}

.divider {
  width: 1px;
  height: 20px;
  background: #e0e0e0;
}
</style>
