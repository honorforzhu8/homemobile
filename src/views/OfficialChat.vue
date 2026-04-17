<template>
  <div class="official-chat">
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
    <div v-else class="chat-content" ref="chatContainer">
      <div v-for="(message, index) in messages" :key="message.id" class="message-wrapper">
        <!-- 时间分隔线 -->
        <div class="time-divider">{{ formatDate(message.time) }}</div>

        <!-- 官方消息 -->
        <div class="message-row">
          <div class="official-avatar-wrapper">
            <div class="official-avatar">
              <v-icon size="24" color="white">mdi-tree</v-icon>
            </div>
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
        <span>联系客服</span>
      </button>
      <div class="divider"></div>
      <button class="action-btn" @click="viewCommunityRules">
        <span>社区规则</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'

const router = useRouter()
const chatContainer = ref<HTMLElement | null>(null)

// 消息接口
interface ChatMessage {
  id: number
  content: string
  time: string
  type: 'text' | 'link' | 'system'
}

// 模拟 API 获取官方消息
const fetchOfficialMessages = async (): Promise<ChatMessage[]> => {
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
  queryKey: ['officialChatMessages'],
  queryFn: fetchOfficialMessages,
  staleTime: 5 * 60 * 1000,
  retry: 2
})

// 格式化日期（只显示月日）
const formatDate = (timeStr: string): string => {
  const date = new Date(timeStr)
  return date.toLocaleDateString('zh-CN', { 
    month: '2-digit', 
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).replace(/\//g, '月').replace(',', '日 ')
}

// 格式化消息内容（处理链接）
const formatMessage = (content: string): string => {
  // 将文本中的链接转换为可点击的样式
  return content.replace(
    /<a href="([^"]+)">([^<]+)<\/a>/g,
    '<a href="$1" class="message-link">$2</a>'
  )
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
  router.push('/platform-rules')
}
</script>

<style scoped>
.official-chat {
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

/* 聊天内容 */
.chat-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  background: #f5f5f5;
}

.message-wrapper {
  margin-bottom: 20px;
}

/* 时间分隔线 */
.time-divider {
  text-align: center;
  margin: 16px 0;
  font-size: 12px;
  color: #999;
}

/* 消息行 */
.message-row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.official-avatar-wrapper {
  flex-shrink: 0;
}

.official-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-bubble {
  background: white;
  border-radius: 8px;
  padding: 12px 14px;
  max-width: calc(100% - 60px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.message-text {
  font-size: 15px;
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
  justify-content: center;
  gap: 8px;
  padding: 8px 24px;
  border: none;
  background: transparent;
  color: #333;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 1;
}

.action-btn:hover {
  color: #666;
}

.divider {
  width: 1px;
  height: 20px;
  background: #e0e0e0;
}
</style>
