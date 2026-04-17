<template>
  <Transition name="fade">
    <div v-if="visible" class="message-modal-overlay" @click="onClose">
      <Transition name="slide-up">
        <div v-if="visible" class="message-modal" @click.stop>
          <!-- 顶部装饰 -->
          <div class="modal-header-decoration">
            <div class="drag-handle"></div>
            <div class="yo-text">Yo</div>
            <button class="help-btn" @click="onClose">×</button>
          </div>

          <!-- 用户信息 -->
          <div class="user-info-header">
            <img v-if="user" :src="user.avatar" class="target-avatar" :alt="user?.nickname" />
            <div class="user-meta">
              <h3 class="user-name">{{ user?.nickname }}</h3>
              <p class="user-detail">{{ userDetailDisplay }}</p>
            </div>
          </div>

          <!-- 消息输入框 -->
          <div class="message-input-box">
            <textarea
              v-model="messageContent"
              class="message-textarea"
              :placeholder="placeholder"
              :maxlength="maxLength"
              rows="3"
            />
            <div class="input-actions">
              <span class="char-count">{{ messageContent.length }}/{{ maxLength }}</span>
            </div>
          </div>

          <!-- 底部操作区 -->
          <div class="modal-footer">
            <div class="remaining-info">
              <div class="remaining-badge">
                <span class="badge-icon">📨</span>
                <span class="badge-text">剩余 {{ remainingCount === 1 ? '1' : remainingCount }} 个</span>
              </div>
              <p class="remaining-desc">私信直达，配对率翻倍</p>
            </div>
            <button
              class="send-message-btn"
              :disabled="!messageContent.trim() || remainingCount <= 0"
              @click="onSend"
            >
              发送悄悄话
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface User {
  avatar: string
  nickname: string
  meta?: string
  age?: number
  height?: string
}

interface Props {
  visible: boolean
  user: User | null
  remainingCount: number
  maxLength?: number
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  maxLength: 80,
  placeholder: ''
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  'send': [content: string]
}>()

const messageContent = ref('')

// 用户信息显示
const userDetailDisplay = computed(() => {
  if (!props.user) return ''
  if (props.user.meta) {
    return props.user.meta
  }
  const parts = []
  if (props.user.age) parts.push(`${props.user.age}岁`)
  if (props.user.height) parts.push(props.user.height)
  return parts.length > 0 ? parts.join(' · ') : ''
})

// 关闭弹窗
const onClose = () => {
  emit('update:visible', false)
}

// 发送消息
const onSend = () => {
  if (!messageContent.value.trim() || props.remainingCount <= 0) return
  emit('send', messageContent.value.trim())
}

// 弹窗关闭时清空输入
watch(() => props.visible, (val) => {
  if (!val) {
    messageContent.value = ''
  }
})
</script>

<style scoped>
/* 遮罩层 */
.message-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 76px; /* 底部导航栏 56px + 额外 20px */
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 弹窗容器 - 使用 HistoryView.vue 原有样式 */
.message-modal {
  background: linear-gradient(180deg, #f8f5ff 0%, #ffffff 100%);
  border-radius: 24px 24px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 16px 20px 32px;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* 顶部装饰 */
.modal-header-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 20px;
}

.drag-handle {
  width: 40px;
  height: 4px;
  background: #ddd;
  border-radius: 2px;
}

.yo-text {
  position: absolute;
  right: 40px;
  font-size: 48px;
  font-weight: 700;
  color: #a78bfa;
  opacity: 0.6;
  font-style: italic;
}

.help-btn {
  position: absolute;
  right: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #ddd;
  background: white;
  color: #999;
  font-size: 14px;
  cursor: pointer;
}

/* 用户信息头部 */
.user-info-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.target-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-meta {
  flex: 1;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px;
}

.user-detail {
  font-size: 14px;
  color: #999;
  margin: 0;
}

/* 消息输入框 */
.message-input-box {
  background: white;
  border: 2px solid #a78bfa;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 20px;
}

.message-textarea {
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  color: #333;
  resize: none;
  background: transparent;
  font-family: inherit;
  min-height: 80px;
}

.message-textarea::placeholder {
  color: #ccc;
}

.input-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 12px;
}

.char-count {
  font-size: 13px;
  color: #999;
}

/* 底部操作区 */
.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.remaining-info {
  flex: 1;
}

.remaining-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.badge-icon {
  font-size: 16px;
}

.badge-text {
  font-size: 16px;
  font-weight: 600;
  color: #7c6bff;
}

.remaining-desc {
  font-size: 13px;
  color: #999;
  margin: 0;
}

.send-message-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 28px;
  padding: 14px 24px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.send-message-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.send-message-btn:active:not(:disabled) {
  transform: scale(0.98);
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
