<template>
  <div class="customer-service">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">在线客服</div>
      <div class="header-right">
        <span class="status-dot online"></span>
        <span class="status-text">在线</span>
      </div>
    </div>

    <!-- 聊天消息区域 -->
    <div class="chat-container">
      <!-- 聊天记录 -->
      <div class="chat-messages" ref="messagesContainer">
        <!-- 系统消息 -->
        <div class="system-message">
          <span>您好！我是成家客服，很高兴为您服务😊</span>
        </div>

        <!-- 用户消息 -->
        <div 
          v-for="(message, index) in userMessages" 
          :key="'user-' + index"
          class="message-item user-message"
        >
          <div class="message-bubble">{{ message.text }}</div>
          <div class="message-time">{{ formatTime(message.timestamp) }}</div>
        </div>

        <!-- 客服消息 -->
        <div 
          v-for="(message, index) in serviceMessages" 
          :key="'service-' + index"
          class="message-item service-message"
        >
          <div class="avatar">
            <v-icon color="white">mdi-robot</v-icon>
          </div>
          <div class="message-content">
            <div class="message-bubble">{{ message.text }}</div>
            <div class="message-time">{{ formatTime(message.timestamp) }}</div>
          </div>
        </div>

        <!-- 正在输入状态 -->
        <div v-if="isTyping" class="message-item service-message typing">
          <div class="avatar">
            <v-icon color="white">mdi-robot</v-icon>
          </div>
          <div class="message-content">
            <div class="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="input-container">
      <div class="input-wrapper">
        <input 
          v-model="inputText" 
          type="text" 
          placeholder="输入您的问题..."
          @keyup.enter="sendMessage"
          @input="checkInput"
        />
        <button 
          class="send-btn" 
          :disabled="!canSend"
          @click="sendMessage"
        >
          <v-icon>mdi-send</v-icon>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 聊天相关数据
const userMessages = ref<any[]>([])
const serviceMessages = ref<any[]>([])
const inputText = ref('')
const isTyping = ref(false)
const canSend = ref(false)
const messagesContainer = ref<HTMLElement | null>(null)

// 模拟回复数据
const replyTemplates = [
  { text: '您好！请问您有什么问题需要帮助？', delay: 1000 },
  { text: '我来帮您解决这个问题😊', delay: 1500 },
  { text: '您的问题已经记录，我们会尽快处理。', delay: 1200 },
  { text: '感谢您的反馈！我们会持续优化服务。', delay: 900 },
  { text: '这个问题很常见，您可以尝试...', delay: 1300 },
  { text: '我需要查看一下相关信息，请稍等。', delay: 1800 },
]

// 格式化时间
const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

// 返回
const goBack = () => {
  router.back()
}

// 检查输入状态
const checkInput = () => {
  canSend.value = inputText.value.trim().length > 0
}

// 发送消息
const sendMessage = () => {
  if (!canSend.value) return

  const newMessage = {
    text: inputText.value.trim(),
    timestamp: Date.now()
  }

  userMessages.value.push(newMessage)
  inputText.value = ''
  canSend.value = false

  // 滚动到底部
  scrollToBottom()

  // 模拟客服回复
  simulateReply()
}

// 模拟客服回复
const simulateReply = () => {
  isTyping.value = true

  // 随机选择一个回复模板
  const randomReply = replyTemplates[Math.floor(Math.random() * replyTemplates.length)]
  
  setTimeout(() => {
    isTyping.value = false
    
    const serviceMessage = {
      text: randomReply.text,
      timestamp: Date.now()
    }
    
    serviceMessages.value.push(serviceMessage)
    scrollToBottom()
  }, randomReply.delay)
}

// 滚动到底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  }, 100)
}

// 页面加载时自动滚动到底部
onMounted(() => {
  scrollToBottom()
})

// 监听消息变化自动滚动
watch([userMessages, serviceMessages, isTyping], () => {
  scrollToBottom()
})
</script>

<style scoped>
.customer-service {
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
}

.header-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4CAF50;
  animation: pulse 2s infinite;
}

.status-dot.online {
  background: #4CAF50;
}

.status-text {
  font-size: 12px;
  color: #666;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* 聊天容器 */
.chat-container {
  flex: 1;
  overflow: hidden;
}

.chat-messages {
  height: 100%;
  overflow-y: auto;
  padding: 16px;
  background: #f5f5f5;
}

/* 消息样式 */
.message-item {
  display: flex;
  margin-bottom: 12px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 用户消息 */
.user-message {
  justify-content: flex-end;
  flex-direction: column;
  align-items: flex-end;
}

/* 客服消息 */
.service-message {
  justify-content: flex-start;
  align-items: flex-start;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #4CAF50;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 8px;
}

.message-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* 消息气泡 */
.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 16px;
  word-wrap: break-word;
  line-height: 1.4;
  font-size: 14px;
}

.user-message .message-bubble {
  background: #4CAF50;
  color: white;
  border-bottom-right-radius: 4px;
}

.service-message .message-bubble {
  background: white;
  color: #333;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

/* 消息时间 */
.message-time {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  padding: 0 4px;
}

/* 系统消息 */
.system-message {
  text-align: center;
  margin: 16px 0;
  animation: fadeIn 0.3s ease;
}

.system-message span {
  display: inline-block;
  padding: 6px 12px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  font-size: 12px;
  color: #666;
}

/* 正在输入状态 */
.typing {
  margin-bottom: 12px;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 12px 16px;
  background: white;
  border-radius: 16px;
  border-bottom-left-radius: 4px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ccc;
  animation: bounce 1.4s infinite ease-in-out both;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

/* 输入区域 */
.input-container {
  padding: 12px 16px;
  background: white;
  border-top: 1px solid #f0f0f0;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 24px;
}

.input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  outline: none;
  padding: 8px 12px;
}

.input-wrapper input::placeholder {
  color: #999;
}

.send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #4CAF50;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.send-btn:hover:not(:disabled) {
  background: #45a049;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

/* 滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 4px;
}

.chat-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

.chat-messages::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}
</style>
