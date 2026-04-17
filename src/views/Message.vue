<template>
  <div class="message-view">
    <!-- 消息列表页面 -->
    <div v-if="!currentChat" class="message-list-page">
      <!-- 顶部标题 -->
      <div class="message-header">
        <span class="header-title">消息</span>
        <button class="message-btn" @click="onMessage">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            <path d="M12 2v1"/>
          </svg>
        </button>
      </div>

      <!-- 喜欢我的人 -->
      <div class="likes-section" @click="goToLikes">
        <div class="likes-avatar-wrapper">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" class="likes-avatar" />
          <span class="likes-badge"></span>
        </div>
        <div class="likes-info">
          <div class="likes-title">喜欢我的人(119人)</div>
          <div class="likes-subtitle">解锁喜欢你的人，即刻匹配</div>
        </div>
      </div>

      <!-- 聊天列表 -->
      <div class="chat-list">
        <!-- 加载状态 -->
        <div v-if="messageListLoading" class="loading-state">
          <v-progress-circular indeterminate color="primary" size="32" />
          <span class="loading-text">加载中...</span>
        </div>
        
        <!-- 消息列表 -->
        <template v-else>
          <div
            v-for="msg in messageList"
            :key="msg.id"
            class="chat-list-item"
            :class="{ 
              'is-official': msg.isOfficial, 
              'is-system': msg.isSystem,
              'is-user': !msg.isOfficial && !msg.isSystem 
            }"
            @click="handleMessageClick(msg)"
            @contextmenu.prevent="openChatMenu(msg, $event)"
            @touchstart="onChatTouchStart(msg, $event)"
            @touchend="onChatTouchEnd(msg)"
          >
            <div class="avatar-wrapper">
              <img :src="msg.avatar" class="avatar" :class="{ 'official-avatar': msg.isOfficial || msg.isSystem }" />
              <div v-if="msg.unread" class="unread-badge">{{ msg.unread > 99 ? '99+' : msg.unread }}</div>
              <!-- 在线状态指示器（仅用户） -->
              <div v-if="!msg.isOfficial && !msg.isSystem" class="online-indicator"></div>
            </div>
            <div class="chat-info">
              <div class="chat-header">
                <div class="name-row">
                  <span class="chat-name">{{ msg.name }}</span>
                  <span v-if="msg.hasHeart" class="heart-icon">💗</span>
                  <span v-if="msg.isOfficial" class="official-tag">官方</span>
                  <span v-else-if="msg.isSystem" class="system-tag">系统</span>
                </div>
                <span class="chat-time">{{ msg.time }}</span>
              </div>
              <div class="chat-preview" :class="{ 'official-preview': msg.isOfficial || msg.isSystem }">
                {{ msg.lastMessage }}
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- 长按菜单弹窗 -->
      <div v-if="showChatMenu" class="chat-menu-overlay" @click="showChatMenu = false">
        <div class="chat-menu" @click.stop>
          <div class="chat-menu-item" @click="handleChatMenuAction('pin')">置顶</div>
          <div class="chat-menu-divider"></div>
          <div class="chat-menu-item danger" @click="handleChatMenuAction('delete')">删除</div>
          <div class="chat-menu-divider"></div>
          <div class="chat-menu-item cancel" @click="showChatMenu = false">取消</div>
        </div>
      </div>
    </div>

    <!-- 聊天窗口 -->
    <div v-else class="chat-window">
      <!-- 聊天头部 -->
      <div class="chat-header-bar">
        <v-btn icon size="small" @click="closeChat">
          <v-icon>mdi-arrow-left</v-icon>
        </v-btn>
        <!-- 官方消息头部 -->
        <div v-if="currentChat?.isOfficial || currentChat?.isSystem" class="official-header-title">
          {{ currentChat.name }}
        </div>
        <template v-else>
          <span class="chat-title">{{ currentChat.name }}</span>
          <!-- 用户在线状态 -->
          <div v-if="chatDetailData" class="user-status">
            <span v-if="chatDetailData.online" class="status-online">在线</span>
            <span v-else-if="chatDetailData.lastSeen" class="status-offline">{{ chatDetailData.lastSeen }}</span>
          </div>
        </template>
        
        <!-- 官方/系统消息右侧按钮 -->
        <div v-if="currentChat?.isOfficial || currentChat?.isSystem" class="header-actions">
          <v-btn icon size="small" variant="text" @click="onHeaderMoreClick">
            <v-icon>mdi-dots-horizontal</v-icon>
          </v-btn>
        </div>
      </div>

      <!-- 长按菜单 Toast -->
      <v-dialog v-model="showActionMenu" max-width="200" overlay-opacity="0.3" content-class="action-menu-dialog">
        <v-card class="action-menu-card">
          <div class="action-menu-item" @click="quoteMessage">
            <v-icon size="20" color="#666">mdi-format-quote-close</v-icon>
            <span>引用</span>
          </div>
          <v-divider />
          <div class="action-menu-item" @click="copyMessage">
            <v-icon size="20" color="#666">mdi-content-copy</v-icon>
            <span>复制</span>
          </div>
          <v-divider />
          <div class="action-menu-item" @click="deleteMessage">
            <v-icon size="20" color="#ef4444">mdi-delete</v-icon>
            <span>删除</span>
          </div>
          <v-divider />
          <div class="action-menu-item report" @click="openReportFromMenu">
            <v-icon size="20" color="#ef4444">mdi-flag</v-icon>
            <span>举报</span>
          </div>
          <v-divider />
          <div class="action-menu-item cancel" @click="cancelMessageSelection">
            <v-icon size="20" color="#999">mdi-close</v-icon>
            <span>取消</span>
          </div>
        </v-card>
      </v-dialog>

      <!-- 举报弹窗 -->
      <ReportModal
        :visible="showReportModal"
        @close="showReportModal = false"
        @submit="onReportSubmit"
      />

      <!-- 聊天消息区域 -->
      <div ref="chatContainer" class="chat-messages" @click="cancelMessageSelection">
        <!-- 加载状态 -->
        <div v-if="chatMessagesLoading" class="chat-loading-state">
          <v-progress-circular indeterminate color="primary" size="28" />
          <span>加载消息中...</span>
        </div>
        
        <!-- 消息列表 -->
        <template v-else>
        <div
          v-for="msg in chatMessages"
          :key="msg.id"
          class="message-item"
          :class="{ 
            'is-me': msg.isMe,
            'is-system': msg.type === 'system'
          }"
        >
          <img v-if="!msg.isMe && msg.type !== 'system'" :src="currentChat.avatar" class="msg-avatar" />
          <img v-if="msg.isMe" :src="myAvatar" class="msg-avatar" />
          <!-- 图片消息 -->
          <div
            v-if="msg.type === 'image'"
            class="message-bubble image-bubble"
            :class="{ 'is-me': msg.isMe }"
            @click.stop="previewImage(msg.imageUrl || '')"
          >
            <img :src="msg.imageUrl" class="chat-image" />
          </div>
          <!-- 语音消息 -->
          <div
            v-else-if="msg.type === 'voice'"
            class="message-bubble voice-bubble"
            :class="{ 'is-me': msg.isMe }"
            @click.stop="playVoice(msg)"
          >
            <v-icon class="voice-icon">mdi-microphone</v-icon>
            <div class="voice-duration">{{ formatDuration(msg.duration) }}</div>
            <div class="voice-waves">
              <div class="wave"></div>
              <div class="wave"></div>
              <div class="wave"></div>
            </div>
          </div>
          <!-- 文字消息 -->
          <div
            v-else-if="msg.type !== 'system'"
            class="message-bubble"
            @click.stop="selectMessage(msg.id)"
          >
            {{ msg.content }}
          </div>
          <!-- 系统/官方消息 -->
          <div v-else class="official-message-row">
            <div class="official-msg-icon">
              <img :src="currentChat?.avatar" />
            </div>
            <div class="official-message-card">
              <div class="official-message-content">{{ msg.content }}</div>
            </div>
          </div>
        </div>
        </template>
      </div>

      <!-- 图片预览弹窗 -->
      <v-dialog v-model="showPreview" max-width="90%">
        <img :src="previewUrl" class="preview-image" @click="showPreview = false" />
      </v-dialog>

      <!-- 官方/系统消息底部功能栏（仅亲宝小助手显示） -->
      <div v-if="currentChat?.name === '亲宝小助手'" class="chat-footer-actions">
        <button class="footer-btn" @click="contactCustomerService">
          <span>联系客服</span>
        </button>
        <div class="footer-divider"></div>
        <button class="footer-btn" @click="viewCommunityRules">
          <span>社区规则</span>
        </button>
      </div>

      <!-- 输入区域（系统消息隐藏） -->
      <div v-if="!currentChat?.isOfficial && !currentChat?.isSystem" class="chat-input-area">
        <v-btn
          icon
          size="small"
          :color="isVoiceMode ? 'primary' : undefined"
          variant="text"
          @click="toggleVoiceMode"
        >
          <v-icon>mdi-microphone</v-icon>
        </v-btn>

        <!-- 录音界面 -->
        <div v-if="isVoiceMode" class="recording-area">
          <div v-if="!isRecording" class="recording-hint">
            按住说话
          </div>
          <div v-else class="recording-active">
            <div class="recording-duration">{{ formatDuration(recordingDuration) }}</div>
            <v-icon color="red" class="recording-indicator">mdi-microphone</v-icon>
          </div>
        </div>
        <!-- 文字输入 -->
        <input
          v-else
          v-model="inputText"
          class="chat-input"
          placeholder="发送消息..."
          @keyup.enter="sendMessage"
        />
        <v-btn v-if="!isVoiceMode" icon size="small" variant="text" @click="triggerImageUpload">
          <v-icon>mdi-image-outline</v-icon>
        </v-btn>
        <input
          v-if="!isVoiceMode"
          ref="imageInput"
          type="file"
          accept="image/*"
          style="display: none"
          @change="handleImageSelect"
        />
        <v-btn
          v-if="!isVoiceMode"
          icon
          size="small"
          color="primary"
          :disabled="!inputText.trim()"
          @click="sendMessage"
        >
          <v-icon>mdi-send</v-icon>
        </v-btn>
        <v-btn
          v-if="isVoiceMode"
          icon
          size="small"
          color="primary"
          @touchstart.prevent="startRecording"
          @touchend.prevent="stopRecording"
          @mousedown.prevent="startRecording"
          @mouseup.prevent="stopRecording"
        >
          <v-icon>mdi-microphone</v-icon>
        </v-btn>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'
import ReportModal from '@/components/ReportModal.vue'
import {
  useMessageList,
  useChatDetail,
  useChatMessages,
  useSendMessage,
  useMarkAsRead,
  type MessageListItem,
  type ChatMessage,
} from '@/composables/useMessages'

const router = useRouter()
const { showToast } = useToast()

const appStore = useAppStore()
const chatContainer = ref<HTMLElement | null>(null)
const imageInput = ref<HTMLInputElement | null>(null)
const currentChat = ref<MessageListItem | null>(null)
const inputText = ref('')

// ---- Vue Query 数据获取 ----
// 消息列表
const { data: messageListData, isLoading: messageListLoading } = useMessageList()

// 当前聊天详情（根据 currentChat.id 动态获取）
const currentChatId = computed(() => currentChat.value?.id || 0)
const { data: chatDetailData } = useChatDetail(currentChatId.value)

// 当前聊天消息
const { data: chatMessagesData, isLoading: chatMessagesLoading } = useChatMessages(currentChatId.value)

// 发送消息
const sendMessageMutation = useSendMessage()

// 标记已读
const markAsReadMutation = useMarkAsRead()

// 合并本地状态和远程数据
const messageList = computed(() => messageListData.value || [])
const chatMessages = computed(() => chatMessagesData.value || [])
const showPreview = ref(false)
const previewUrl = ref('')
const showReportDialog = ref(false)
const selectedReason = ref('')
const reportDetail = ref('')
const reportLoading = ref(false)
const myAvatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me&backgroundColor=b6e3f4'

// 录音相关
const isRecording = ref(false)
const recordingDuration = ref(0)
const recordingTimer = ref<ReturnType<typeof setInterval> | null>(null)
const isVoiceMode = ref(false)

// 选中消息相关
const selectedMessageId = ref<number | null>(null)
let longPressTimer: ReturnType<typeof setTimeout> | null = null

// 长按菜单 Toast
const showActionMenu = ref(false)
const selectedMessageContent = ref('')

// 举报弹窗
const showReportModal = ref(false)

// 长按聊天菜单
const showChatMenu = ref(false)
const selectedChatMsg = ref<MessageListItem | null>(null)

function openChatMenu(msg: MessageListItem, event: MouseEvent) {
  event.preventDefault()
  selectedChatMsg.value = msg
  showChatMenu.value = true
}

// 移动端长按处理
let chatLongPressTimer: ReturnType<typeof setTimeout> | null = null
let isLongPress = false

function onChatTouchStart(msg: MessageListItem, event: TouchEvent) {
  isLongPress = false
  chatLongPressTimer = setTimeout(() => {
    isLongPress = true
    openChatMenu(msg, event as unknown as MouseEvent)
  }, 500)
}

function onChatTouchEnd(msg: MessageListItem) {
  if (chatLongPressTimer) {
    clearTimeout(chatLongPressTimer)
    chatLongPressTimer = null
  }
  // 如果不是长按，则触发点击
  if (!isLongPress) {
    handleMessageClick(msg)
  }
}

function handleChatMenuAction(action: string) {
  showChatMenu.value = false
  if (!selectedChatMsg.value) return

  switch (action) {
    case 'pin':
      // 将选中项移到列表顶部
      const index = messageList.value.findIndex(m => m.id === selectedChatMsg.value!.id)
      if (index > 0) {
        const item = messageList.value.splice(index, 1)[0]
        messageList.value.unshift(item)
      }
      showToast('已设为置顶')
      break
    case 'delete':
      const delIndex = messageList.value.findIndex(m => m.id === selectedChatMsg.value!.id)
      if (delIndex > -1) {
        messageList.value.splice(delIndex, 1)
        showToast('已删除')
      }
      break
  }
  selectedChatMsg.value = null
}

const reportReasons = [
  { value: 'harassment', label: '骚扰信息' },
  { value: 'spam', label: '垃圾广告' },
  { value: 'fake', label: '虚假信息' },
  { value: 'obscene', label: '色情内容' },
  { value: 'violence', label: '暴力内容' },
  { value: 'illegal', label: '违法犯罪' },
  { value: 'other', label: '其他' },
]

// 使用从 composables 导入的类型
interface LocalChatMessage {
  id: number
  content: string
  isMe: boolean
  time: string
  type?: 'text' | 'image' | 'voice' | 'system'
  imageUrl?: string
  duration?: number
}

function openChat(msg: MessageListItem) {
  currentChat.value = msg
  
  // 标记为已读
  if (msg.unread > 0) {
    markAsReadMutation.mutate(msg.id)
  }
  
  // 重置选中状态
  cancelMessageSelection()
  nextTick(() => {
    scrollToBottom()
  })
}

function closeChat() {
  currentChat.value = null
}

function sendMessage() {
  if (!inputText.value.trim() || !currentChat.value) return

  const content = inputText.value.trim()
  
  // 使用 Vue Query mutation 发送消息
  sendMessageMutation.mutate(
    {
      chatId: currentChat.value.id,
      content,
      type: 'text',
    },
    {
      onSuccess: () => {
        inputText.value = ''
        nextTick(() => {
          scrollToBottom()
        })
      },
    }
  )
}

function scrollToBottom() {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

function triggerImageUpload() {
  imageInput.value?.click()
}

function handleImageSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const imageUrl = e.target?.result as string
    sendImageMessage(imageUrl)
  }
  reader.readAsDataURL(file)
  // 清空input，允许重复选择同一张图片
  target.value = ''
}

function sendImageMessage(imageUrl: string) {
  chatMessages.value.push({
    id: Date.now(),
    content: '',
    isMe: true,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    type: 'image',
    imageUrl,
  })

  // 更新列表中的最后一条消息
  if (currentChat.value) {
    currentChat.value.lastMessage = '[图片]'
    currentChat.value.time = '现在'
  }

  nextTick(() => {
    scrollToBottom()
  })
}

function previewImage(url: string) {
  previewUrl.value = url
  showPreview.value = true
}

// 长按选中消息
function onMessageTouchStart(msgId: number, event: TouchEvent | MouseEvent) {
  // 阻止默认行为和冒泡
  if (event.cancelable) {
    event.preventDefault()
  }
  event.stopPropagation()

  longPressTimer = setTimeout(() => {
    selectMessage(msgId)
  }, 500)
}

function onMessageTouchEnd(event?: TouchEvent | MouseEvent) {
  if (longPressTimer) {
    clearTimeout(longPressTimer)
    longPressTimer = null
  }
}

function selectMessage(msgId: number) {
  console.log('selectMessage called with id:', msgId)
  const msg = chatMessages.value.find(m => m.id === msgId)
  console.log('Found message:', msg)
  if (!msg) {
    console.log('Message not found')
    return
  }
  // 如果没有 type 字段，默认为文本消息；如果有 type 字段，必须是 text 类型
  if (msg.type && msg.type !== 'text') {
    console.log('Message is not text type:', msg.type)
    return
  }

  selectedMessageId.value = msgId
  selectedMessageContent.value = msg.content
  showActionMenu.value = true
  console.log('showActionMenu set to:', showActionMenu.value)
}

function cancelMessageSelection() {
  selectedMessageId.value = null
  selectedMessageContent.value = ''
  showActionMenu.value = false
}

// 复制消息
async function copyMessage() {
  if (!selectedMessageContent.value) return

  try {
    await navigator.clipboard.writeText(selectedMessageContent.value)
    showActionMenu.value = false
    alert('已复制到剪贴板')
  } catch {
    // 降级方案
    const textarea = document.createElement('textarea')
    textarea.value = selectedMessageContent.value
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    showActionMenu.value = false
    alert('已复制到剪贴板')
  }
}

// 引用消息
function quoteMessage() {
  if (!selectedMessageContent.value) return
  inputText.value = `「${selectedMessageContent.value}」\n`
  showActionMenu.value = false
  // 聚焦输入框
  const inputEl = document.querySelector('.chat-input') as HTMLInputElement
  if (inputEl) {
    inputEl.focus()
  }
}

// 删除消息
function deleteMessage() {
  if (!selectedMessageId.value) return
  const index = chatMessages.value.findIndex(m => m.id === selectedMessageId.value)
  if (index > -1) {
    chatMessages.value.splice(index, 1)
    alert('消息已删除')
  }
  showActionMenu.value = false
}

// 从菜单打开举报
function openReportFromMenu() {
  showActionMenu.value = false
  showReportModal.value = true
}

// 处理举报提交
function onReportSubmit(reason: string) {
  // 获取被举报的消息内容
  const reportedMsg = chatMessages.value.find(msg => msg.id === selectedMessageId.value)
  console.log('举报消息:', {
    messageId: selectedMessageId.value,
    messageContent: reportedMsg?.content || '[图片]',
    messageType: reportedMsg?.type,
    reason: reason
  })

  showReportModal.value = false

  // 取消选中状态
  cancelMessageSelection()

  // 显示成功提示
  alert('举报成功，我们会尽快处理')
}

async function submitReport() {
  if (!selectedReason.value) return

  reportLoading.value = true

  // 获取被举报的消息内容
  const reportedMsg = chatMessages.value.find(msg => msg.id === selectedMessageId.value)
  console.log('举报消息:', {
    messageId: selectedMessageId.value,
    messageContent: reportedMsg?.content || '[图片]',
    messageType: reportedMsg?.type,
    reason: selectedReason.value,
    detail: reportDetail.value
  })

  // 模拟提交举报
  await new Promise(resolve => setTimeout(resolve, 1000))

  reportLoading.value = false
  showReportDialog.value = false
  selectedReason.value = ''
  reportDetail.value = ''

  // 取消选中状态
  cancelMessageSelection()

  // 显示成功提示
  alert('举报成功，我们会尽快处理')
}

// 语音相关函数
function toggleVoiceMode() {
  isVoiceMode.value = !isVoiceMode.value
  inputText.value = ''
}

function startRecording() {
  isRecording.value = true
  recordingDuration.value = 0
  recordingTimer.value = setInterval(() => {
    recordingDuration.value++
  }, 1000)
}

function stopRecording() {
  if (!isRecording.value) return

  isRecording.value = false
  if (recordingTimer.value) {
    clearInterval(recordingTimer.value)
    recordingTimer.value = null
  }

  // 发送语音消息
  if (recordingDuration.value > 0) {
    sendVoiceMessage(recordingDuration.value)
  }

  recordingDuration.value = 0
}

function sendVoiceMessage(duration: number) {
  chatMessages.value.push({
    id: Date.now(),
    content: '',
    isMe: true,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    type: 'voice',
    duration,
  })

  // 更新列表中的最后一条消息
  if (currentChat.value) {
    currentChat.value.lastMessage = '[语音]'
    currentChat.value.time = '现在'
  }

  nextTick(() => {
    scrollToBottom()
  })
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function playVoice(msg: ChatMessage) {
  console.log('播放语音:', msg.duration)
  // 这里可以集成实际的音频播放功能
  // 模拟播放
  alert(`播放语音 ${formatDuration(msg.duration || 0)}`)
}

// 跳转到喜欢我的人
function goToLikes() {
  router.push({ path: '/home', query: { tab: 'search', subMenu: 'recentViewers' } })
}

// 处理消息点击
function handleMessageClick(msg: MessageListItem) {
  // 悄悄话跳转到小纸条消息列表页
  if (msg.isSystem && msg.name === '悄悄话') {
    router.push('/note-messages')
    return
  }
  // 家园小助手/亲宝小助手官方消息跳转到官方聊天页
  if (msg.isOfficial && (msg.name === '家园小助手' || msg.name === '亲宝小助手')) {
    router.push('/official-chat')
    return
  }
  // 官方消息预览（成家币到账等）跳转到官方聊天页
  if (msg.lastMessage && (msg.lastMessage.includes('成家币') || msg.lastMessage.includes('增值服务'))) {
    router.push('/official-chat')
    return
  }
  // 包含邀请内容的消息跳转到邀请响应页
  if (msg.lastMessage && msg.lastMessage.includes('周末有空一起吃饭吗')) {
    router.push({
      path: '/invitation-response',
      query: { message: msg.lastMessage }
    })
    return
  }
  // 普通用户私信跳转到私信详情页
  if (!msg.isOfficial && !msg.isSystem) {
    router.push(`/private-message/${msg.id}`)
    return
  }
  // 其他消息正常打开聊天
  openChat(msg)
}

onMounted(() => {
  appStore.setPageTitle('消息')
})

// 联系客服
function contactCustomerService() {
  showToast('正在连接客服...')
}

// 查看社区规则
function viewCommunityRules() {
  router.push('/platform-rules')
}

// 头部更多按钮点击
function onHeaderMoreClick() {
  console.log('Header more clicked')
}

// 消息按钮点击
function onMessage() {
  router.push('/notifications')
}
</script>

<script lang="ts">
export default {
  name: 'MessageView',
}
</script>

<style scoped lang="scss">
.message-view {
  min-height: 100%;
  background: #f5f5f5;
}

// 消息列表页面
.message-list-page {
  background: #fff;
  min-height: 100%;
}

// 顶部标题
.message-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  position: relative;

  .header-title {
    font-size: 20px;
    font-weight: 600;
    color: #333;
  }

  .message-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: #f5f5f5;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background: #e0e0e0;
    }

    &:active {
      transform: scale(0.95);
    }

    svg {
      width: 20px;
      height: 20px;
      color: #666;
    }
  }
}

// 喜欢我的人
.likes-section {
  display: flex;
  align-items: center;
  padding: 16px;
  margin: 0 16px 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  cursor: pointer;

  &:active {
    background: #f9f9f9;
  }

  .likes-avatar-wrapper {
    position: relative;
    width: 56px;
    height: 56px;

    .likes-avatar {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      object-fit: cover;
      filter: blur(3px);
    }

    .likes-badge {
      position: absolute;
      right: 2px;
      bottom: 2px;
      width: 12px;
      height: 12px;
      background-color: #ff3b30;
      border-radius: 50%;
      border: 2px solid #fff;
    }
  }

  .likes-info {
    margin-left: 12px;

    .likes-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
    }

    .likes-subtitle {
      font-size: 13px;
      color: #999;
      margin-top: 4px;
    }
  }
}

// 聊天列表
.chat-list {
  background: #fff;
  padding: 0 16px;
  min-height: 200px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  gap: 12px;

  .loading-text {
    font-size: 14px;
    color: #999;
  }
}

.chat-list-item {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;

  &:active {
    background: #f9f9f9;
  }

  &.is-official,
  &.is-system {
    .avatar {
      border-radius: 50%;
    }
  }
}

.avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.unread-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: #ff4d4f;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
}

.chat-info {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.chat-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.heart-icon {
  font-size: 14px;
}

.official-tag {
  font-size: 11px;
  color: #07c160;
  background: rgba(7, 193, 96, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}

.chat-time {
  font-size: 12px;
  color: #999;
}

.chat-preview {
  margin-top: 6px;
  font-size: 14px;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 官方消息欢迎卡片
.official-welcome-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 16px 16px;
  margin-bottom: 8px;

  .welcome-icon-wrapper {
    position: relative;
    margin-bottom: 12px;

    .welcome-avatar {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #fff;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }

    .welcome-badge {
      position: absolute;
      right: -2px;
      bottom: -2px;
      width: 22px;
      height: 22px;
      background: #07c160;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #fff;
      box-shadow: 0 1px 4px rgba(7, 193, 96, 0.3);
    }
  }

  .welcome-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 4px;
  }

  .welcome-desc {
    font-size: 13px;
    color: #999;
  }
}

// 官方消息样式 - 横向布局（图标+卡片）
.official-message-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 12px 0;
  padding: 0 12px;

  .official-msg-icon {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    overflow: hidden;
    background: #07c160;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .official-message-card {
    flex: 1;
    background: #fff;
    border-radius: 4px;
    padding: 10px 12px;
    max-width: calc(100% - 50px);

    .official-message-content {
      font-size: 15px;
      color: #333;
      line-height: 1.5;
      word-break: break-word;
    }
  }
}

// 系统消息样式（兼容旧样式）
.system-message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 12px 16px;

  .system-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  .system-bubble {
    max-width: calc(100% - 70px);
    padding: 12px 14px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

    &::before {
      content: '';
      position: absolute;
      left: -6px;
      top: 14px;
      border-right: 6px solid #fff;
      border-top: 5px solid transparent;
      border-bottom: 5px solid transparent;
    }
  }

  .system-content {
    font-size: 15px;
    color: #333;
    line-height: 1.5;
    word-break: break-word;
  }
}

// 长按聊天菜单
.chat-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.chat-menu {
  width: 100%;
  max-width: 400px;
  background: #fff;
  border-radius: 16px 16px 0 0;
  padding: 8px 0;
  margin-bottom: env(safe-area-inset-bottom);
}

.chat-menu-item {
  padding: 16px 20px;
  font-size: 16px;
  color: #333;
  text-align: center;
  cursor: pointer;

  &.danger {
    color: #ee4036;
  }

  &.cancel {
    color: #999;
  }
}

.chat-menu-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 0 20px;
}

// 聊天窗口
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

.chat-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;

  .v-btn {
    color: #333;
  }
}

.chat-title {
  font-size: 17px;
  font-weight: 500;
  color: #191919;
}

// 官方消息头部标题
.official-header-title {
  font-size: 17px;
  font-weight: 500;
  color: #333;
  flex: 1;
  text-align: center;
  margin: 0 12px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.user-status {
  font-size: 12px;
  color: #999;
  margin-left: 8px;

  .status-online {
    color: #07c160;
  }

  .status-offline {
    color: #999;
  }
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 12px 0;
  min-height: 0;
  background: #f5f5f5;
}

.chat-loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  gap: 12px;
  color: #999;
  font-size: 14px;
}

.message-item {
  display: flex;
  margin-bottom: 16px;
  align-items: flex-start;
  border-radius: 8px;
  transition: background-color 0.2s;

  // 选中状态
  &.is-selected {
    background-color: rgba(25, 118, 210, 0.1);

    .message-bubble {
      border: 2px solid #1976d2;
      box-shadow: 0 0 8px rgba(25, 118, 210, 0.3);
    }
  }

  &.is-me {
    flex-direction: row-reverse;

    .message-bubble {
      background: #95ec69;
      color: #191919;
      margin-right: 8px;
      margin-left: 0;

      &::after {
        right: -8px;
        left: auto;
        border-left: 8px solid #95ec69;
        border-right: none;
      }
    }
  }
}

.msg-avatar {
  width: 36px;
  height: 36px;
  border-radius: 4px;
  flex-shrink: 0;
}

.message-bubble {
  max-width: 70%;
  padding: 10px 14px;
  background: #fff;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.4;
  color: #191919;
  margin-left: 8px;
  position: relative;
  word-break: break-word;

  &::after {
    content: '';
    position: absolute;
    left: -8px;
    top: 12px;
    border-right: 8px solid #fff;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
  }
}

.image-bubble {
  padding: 4px;
  background: transparent;

  &::after {
    display: none;
  }

  &.is-me {
    margin-right: 8px;
    margin-left: 0;
  }
}

.chat-image {
  max-width: 180px;
  max-height: 240px;
  border-radius: 8px;
  cursor: pointer;
  object-fit: cover;
}

.preview-image {
  width: 100%;
  height: auto;
  display: block;
}

// 长按菜单样式
:deep(.action-menu-dialog) {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
}

.action-menu-card {
  border-radius: 12px !important;
  overflow: hidden;
}

.action-menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:active {
    background-color: #f5f5f5;
  }

  span {
    font-size: 15px;
    color: #333;
  }

  &.report {
    span {
      color: #ef4444;
    }
  }
}

.report-reason-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.report-reason-item {
  padding: 8px 16px;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid transparent;

  &:active {
    background: #e0e0e0;
  }

  &.selected {
    background: #e3f2fd;
    border-color: #1976d2;
    color: #1976d2;
  }
}

.chat-input-area {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #f5f5f5;
  border-top: 1px solid #e0e0e0;
  gap: 4px;
}

// 官方/系统消息底部功能栏
.chat-footer-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 0 calc(14px + env(safe-area-inset-bottom, 0px));
  background: #fff;
  border-top: 1px solid #f0f0f0;
  flex-shrink: 0;

  .footer-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px 0;
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 15px;
    color: #333;
    font-weight: 400;
    transition: all 0.2s;

    &:active {
      opacity: 0.6;
    }

    span {
      font-size: 15px;
      color: #333;
      font-weight: 400;
    }
  }

  .footer-divider {
    width: 1px;
    height: 16px;
    background: #e0e0e0;
  }
}

.chat-input {
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background: #fff;
  font-size: 15px;
  outline: none;

  &::placeholder {
    color: #999;
  }
}

// 语音消息
.voice-bubble {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  min-width: 120px;

  .voice-icon {
    color: #666;
  }

  .voice-duration {
    font-size: 13px;
    color: #666;
  }

  .voice-waves {
    display: flex;
    align-items: center;
    gap: 2px;

    .wave {
      width: 3px;
      background: #666;
      border-radius: 2px;
      animation: wave-animation 1s ease-in-out infinite;

      &:nth-child(1) {
        height: 12px;
        animation-delay: 0s;
      }

      &:nth-child(2) {
        height: 18px;
        animation-delay: 0.1s;
      }

      &:nth-child(3) {
        height: 14px;
        animation-delay: 0.2s;
      }
    }
  }

  &.is-me {
    .voice-icon {
      color: #191919;
    }

    .voice-duration {
      color: #191919;
    }

    .voice-waves {
      .wave {
        background: #191919;
      }
    }
  }
}

@keyframes wave-animation {
  0%, 100% {
    transform: scaleY(1);
  }
  50% {
    transform: scaleY(1.5);
  }
}

// 录音区域
.recording-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;

  .recording-hint {
    font-size: 14px;
    color: #999;
  }

  .recording-active {
    display: flex;
    align-items: center;
    gap: 12px;

    .recording-duration {
      font-size: 16px;
      font-weight: 500;
      color: #191919;
      font-family: monospace;
    }

    .recording-indicator {
      animation: pulse 1.5s ease-in-out infinite;
    }
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.1);
  }
}
</style>
