<template>
  <div class="private-message-page">
    <!-- 顶部导航栏 -->
    <div class="chat-header">
      <button class="back-btn" @click="goBack">
        <v-icon size="24" color="#333">mdi-chevron-left</v-icon>
      </button>
      <div class="user-info">
        <img :src="userAvatar" class="user-avatar-small" :alt="userName" />
        <span class="user-name">{{ userName }}</span>
        <v-icon size="16" color="#ff6b9d">mdi-chevron-down</v-icon>
      </div>
      <button class="more-btn" @click="showMoreMenu = true">
        <v-icon size="20" color="#333">mdi-dots-horizontal</v-icon>
      </button>
    </div>

    <!-- 用户标签区域 -->
    <div v-if="showTagsSection" class="user-tags-section" @click="hideTagsSection">
      <div class="tags-title">Ta 的个人标签</div>
      <div class="tags-list">
        <div class="tag-item">
          <span class="tag-icon">🏖️</span>
          <span class="tag-text">喜欢海边</span>
        </div>
        <div class="tag-item">
          <span class="tag-icon">👶</span>
          <span class="tag-text">恋爱经验少</span>
        </div>
        <div class="tag-item">
          <span class="tag-icon">🈴</span>
          <span class="tag-text">追求三观一致</span>
        </div>
      </div>
    </div>

    <!-- 聊天内容区域 -->
    <div class="chat-content" ref="chatContainer">
      <!-- 时间戳 -->
      <div class="chat-time">03月25日 12:03</div>

      <!-- 对方消息 -->
      <div class="message-row message-left">
        <img :src="userAvatar" class="message-avatar" alt="对方" />
        <div 
          class="message-bubble message-bubble-white"
          @contextmenu.prevent="showMessageMenu('你好很高兴认识你', $event)"
          @touchstart="onMessageTouchStart('你好很高兴认识你', $event)"
          @touchend="onMessageTouchEnd"
        >
          你好很高兴认识你
        </div>
      </div>

      <!-- 系统提示 -->
      <div class="system-hint">
        对方向你投递了一个悄悄话，回复即可配对
      </div>

      <!-- 时间戳 -->
      <div class="chat-time">03月25日 12:14</div>

      <!-- 我的消息 -->
      <div class="message-row message-right">
        <div class="message-bubble message-bubble-green">
          我也很开心认识你！中午是自己做吃的还是外卖
        </div>
        <img :src="myAvatar" class="message-avatar" alt="我" />
      </div>

      <!-- 配对成功提示卡片 -->
      <div class="match-success-card">
        <div class="match-success-header">
          <v-icon size="20" color="#ff6b9d">mdi-heart-circle</v-icon>
          <span class="match-success-title">配对成功开启聊天</span>
        </div>
        <div class="chat-tips">
          <div class="chat-tips-title">聊天小贴士</div>
          <div class="chat-tips-list">
            <div class="chat-tip-item">1. 建议相互信任后，再交换联系方式</div>
            <div class="chat-tip-item">2. 警惕金钱往来，拒绝赌博/彩票/投资邀约</div>
            <div class="chat-tip-item">3. 遇到骚扰直接拉黑并举报，成家立业为你保驾护航</div>
          </div>
        </div>
      </div>

      <!-- 对方消息 -->
      <div class="message-row message-left">
        <img :src="userAvatar" class="message-avatar" alt="对方" />
        <div class="message-bubble message-bubble-white">
          Hello，希望一起度过愉快的聊天时光～
        </div>
      </div>

      <!-- 我的消息 -->
      <div class="message-row message-right">
        <div class="message-bubble message-bubble-green">
          你这是自动回复吗
        </div>
        <img :src="myAvatar" class="message-avatar" alt="我" />
      </div>

      <!-- 引用消息 -->
      <div class="message-row message-left">
        <img :src="userAvatar" class="message-avatar" alt="对方" />
        <div class="message-content">
          <div class="quote-box">
            <span class="quote-name">思晨：</span>
            <span class="quote-text">Hello，希望一起度过愉快的聊天时光～</span>
          </div>
          <div class="message-bubble message-bubble-white">
            你好，
          </div>
        </div>
      </div>

      <!-- 时间戳 -->
      <div class="chat-time">03月25日 13:33</div>
    </div>

    <!-- 消息操作菜单 -->
    <div v-if="showMessageMenu" class="message-menu-overlay" @click="showMessageMenu = false">
      <div 
        class="message-menu" 
        :style="{ left: messageMenuPosition.x + 'px', top: messageMenuPosition.y + 'px' }"
        @click.stop
      >
        <div class="message-menu-item" @click="handleMessageMenuAction('copy')">
          <v-icon size="18" color="#666">mdi-content-copy</v-icon>
          <span>复制</span>
        </div>
        <div class="message-menu-item" @click="handleMessageMenuAction('quote')">
          <v-icon size="18" color="#666">mdi-format-quote-close</v-icon>
          <span>引用</span>
        </div>
        <div class="message-menu-item danger" @click="handleMessageMenuAction('report')">
          <v-icon size="18" color="#ee4036">mdi-flag-outline</v-icon>
          <span>举报</span>
        </div>
      </div>
    </div>

    <!-- 举报弹窗 -->
    <ReportModal
      :visible="showReportModal"
      @close="showReportModal = false"
      @submit="onReportSubmit"
    />

    <!-- 更多操作弹窗 -->
    <div v-if="showMoreMenu" class="more-menu-overlay" @click="showMoreMenu = false">
      <div class="more-menu" @click.stop>
        <div class="menu-item" @click="handleMenuAction('pin')">
          <v-icon size="20" color="#666">mdi-pin-outline</v-icon>
          <span>设为置顶</span>
        </div>
        <div class="menu-item" @click="handleMenuAction('search')">
          <v-icon size="20" color="#666">mdi-magnify</v-icon>
          <span>搜索聊天记录</span>
        </div>
        <div class="menu-item danger" @click="handleMenuAction('unlike')">
          <v-icon size="20" color="#ee4036">mdi-heart-off</v-icon>
          <span>取消喜欢</span>
        </div>
        <div class="menu-item danger" @click="handleMenuAction('report')">
          <v-icon size="20" color="#ee4036">mdi-flag-outline</v-icon>
          <span>举报</span>
        </div>
        <div class="menu-divider"></div>
        <div class="menu-item cancel" @click="showMoreMenu = false">取消</div>
      </div>
    </div>

    <!-- 底部输入区域 -->
    <div class="chat-input-area">
      <button class="input-icon-btn" @click="showToast('语音功能开发中')">
        <v-icon size="24" color="#666">mdi-microphone</v-icon>
      </button>
      <div class="input-box">
        <input 
          v-model="inputText" 
          type="text" 
          placeholder="点击输入聊天内容..." 
          @keyup.enter="sendMessage"
        />
      </div>
      <button class="input-icon-btn" @click="showToast('表情功能开发中')">
        <v-icon size="24" color="#666">mdi-emoticon-outline</v-icon>
      </button>
      <button class="input-icon-btn" @click="showToast('更多功能开发中')">
        <v-icon size="24" color="#666">mdi-plus-circle-outline</v-icon>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'
import ReportModal from '@/components/ReportModal.vue'

const appStore = useAppStore()
const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 用户信息
const userId = ref(route.params.id as string || '1')
const userName = ref('思晨')
const userAvatar = ref('https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop')
const myAvatar = ref('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop')

// 输入框
const inputText = ref('')
const chatContainer = ref<HTMLElement | null>(null)

// 标签区域显示状态
const showTagsSection = ref(true)

// 隐藏标签区域
const hideTagsSection = () => {
  showTagsSection.value = false
}

// 更多菜单
const showMoreMenu = ref(false)

// 举报弹窗
const showReportModal = ref(false)

// 消息菜单
const showMessageMenu = ref(false)
const selectedMessageText = ref('')
const messageMenuPosition = ref({ x: 0, y: 0 })

// 长按计时器
let messageLongPressTimer: ReturnType<typeof setTimeout> | null = null
let isMessageLongPress = false

// 显示消息菜单
const showMessageMenuHandler = (text: string, event: MouseEvent | TouchEvent) => {
  selectedMessageText.value = text
  showMessageMenu.value = true
  
  // 计算菜单位置
  let clientX = 0
  let clientY = 0
  
  if ('touches' in event && event.touches.length > 0) {
    clientX = event.touches[0].clientX
    clientY = event.touches[0].clientY
  } else if ('clientX' in event) {
    clientX = event.clientX
    clientY = event.clientY
  }
  
  // 确保菜单位置在屏幕内
  const menuWidth = 120
  const menuHeight = 150
  let x = clientX
  let y = clientY - 10
  
  if (x + menuWidth / 2 > window.innerWidth) {
    x = window.innerWidth - menuWidth / 2 - 10
  } else if (x - menuWidth / 2 < 0) {
    x = menuWidth / 2 + 10
  }
  
  if (y - menuHeight < 0) {
    y = clientY + menuHeight + 10
  }
  
  messageMenuPosition.value = { x, y }
}

// 触摸开始
const onMessageTouchStart = (text: string, event: TouchEvent) => {
  isMessageLongPress = false
  messageLongPressTimer = setTimeout(() => {
    isMessageLongPress = true
    showMessageMenuHandler(text, event)
  }, 500)
}

// 触摸结束
const onMessageTouchEnd = () => {
  if (messageLongPressTimer) {
    clearTimeout(messageLongPressTimer)
    messageLongPressTimer = null
  }
}

// 处理消息菜单操作
const handleMessageMenuAction = (action: string) => {
  showMessageMenu.value = false
  switch (action) {
    case 'copy':
      navigator.clipboard.writeText(selectedMessageText.value).then(() => {
        showToast('已复制')
      })
      break
    case 'quote':
      showToast('已引用')
      break
    case 'report':
      showReportModal.value = true
      break
  }
}

const handleMenuAction = (action: string) => {
  showMoreMenu.value = false
  switch (action) {
    case 'pin':
      showToast('已设为置顶')
      break
    case 'search':
      showToast('搜索聊天记录')
      break
    case 'unlike':
      showToast('已取消喜欢')
      break
    case 'report':
      showReportModal.value = true
      break
  }
}

const onReportSubmit = (reason: string) => {
  console.log('举报原因:', reason)
  showToast('举报成功，我们会尽快处理')
}

const goBack = () => {
  router.back()
}

// 发送消息
const sendMessage = () => {
  if (!inputText.value.trim()) return
  showToast('消息已发送')
  inputText.value = ''
}

onMounted(() => {
  appStore.setPageTitle('私信')
})
</script>

<style scoped lang="scss">
.private-message-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.chat-header {
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn,
.more-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-avatar-small {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

/* 用户标签区域 */
.user-tags-section {
  background: #fff;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.tags-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 12px;
}

.tags-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.tags-list::-webkit-scrollbar {
  display: none;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #ffe4e9;
  border-radius: 20px;
  white-space: nowrap;
  flex-shrink: 0;
}

.tag-icon {
  font-size: 16px;
}

.tag-text {
  font-size: 14px;
  color: #ff6b81;
  font-weight: 500;
}

/* 聊天内容区域 */
.chat-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* 时间戳 */
.chat-time {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin: 16px 0;
}

/* 系统提示 */
.system-hint {
  text-align: center;
  font-size: 13px;
  color: #999;
  margin: 12px 0;
  padding: 0 20px;
}

/* 消息行 */
.message-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
}

.message-left {
  justify-content: flex-start;
}

.message-right {
  justify-content: flex-end;
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.message-content {
  display: flex;
  flex-direction: column;
  max-width: 70%;
}

/* 消息气泡 */
.message-bubble {
  max-width: 260px;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.5;
  word-wrap: break-word;
}

.message-bubble-white {
  background: #fff;
  color: #333;
  border-radius: 4px 16px 16px 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  position: relative;
}

.message-bubble-green {
  background: #4CAF50;
  color: #fff;
  border-radius: 16px 4px 16px 16px;
}

/* 引用消息 */
.quote-box {
  background: #f0f0f0;
  padding: 8px 12px;
  border-radius: 8px;
  margin-bottom: 4px;
  font-size: 13px;
  color: #666;
  border-left: 3px solid #ddd;
}

.quote-name {
  font-weight: 500;
  color: #999;
}

.quote-text {
  color: #999;
}

/* 配对成功提示卡片 */
.match-success-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin: 16px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.match-success-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.match-success-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.chat-tips-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.chat-tips-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.chat-tip-item {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

/* 消息操作菜单 */
.message-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 200;
}

.message-menu {
  position: fixed;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 8px 0;
  min-width: 120px;
  transform: translate(-50%, -100%);
  margin-top: -10px;
  z-index: 201;
}

.message-menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  white-space: nowrap;
}

.message-menu-item:active {
  background: #f5f5f5;
}

.message-menu-item.danger {
  color: #ee4036;
}

/* 更多操作弹窗 */
.more-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 100;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.more-menu {
  width: 100%;
  max-width: 400px;
  background: #fff;
  border-radius: 16px 16px 0 0;
  padding: 8px 0;
  margin-bottom: env(safe-area-inset-bottom);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  font-size: 16px;
  color: #333;
  cursor: pointer;
  gap: 12px;
}

.menu-item.danger {
  color: #ee4036;
}

.menu-item.cancel {
  justify-content: center;
  color: #999;
  border-top: 1px solid #f0f0f0;
  margin-top: 8px;
  padding-top: 16px;
}

.menu-divider {
  height: 8px;
  background: #f5f5f5;
}

/* 底部输入区域 */
.chat-input-area {
  background: #fff;
  border-top: 1px solid #f0f0f0;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.input-icon-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
}

.input-box {
  flex: 1;
  background: #f5f5f5;
  border-radius: 20px;
  padding: 10px 16px;
}

.input-box input {
  width: 100%;
  border: none;
  background: none;
  font-size: 15px;
  color: #333;
  outline: none;
}

.input-box input::placeholder {
  color: #999;
}
</style>
