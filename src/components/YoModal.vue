<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="yo-modal-overlay" @click.self="$emit('close')">
        <Transition name="slide-up">
          <div v-if="visible" class="yo-modal">
            <!-- 头部 -->
            <div class="yo-header">
              <div class="yo-user-info">
                <img :src="moment?.avatar" class="yo-avatar" />
                <div class="yo-user-detail">
                  <div class="yo-nickname">{{ moment?.nickname }}</div>
                  <div class="yo-meta">{{ moment?.meta ? parseYoMeta(moment.meta) : '' }}</div>
                </div>
              </div>
              <button class="yo-close" @click="$emit('close')">×</button>
            </div>

            <!-- 快捷语 -->
            <div class="quick-messages">
              <div 
                v-for="msg in quickMessages" 
                :key="msg" 
                class="quick-msg-item"
                :class="{ active: yoText === msg }"
                @click="yoText = msg"
              >
                {{ msg }}
              </div>
            </div>

            <!-- 输入框 -->
            <div class="yo-input-area">
              <textarea 
                v-model="yoText" 
                placeholder="说点什么打招呼..." 
                class="yo-input"
                rows="3"
              ></textarea>
              <div class="input-tools">
                <div class="remaining-count">
                  剩余 <span class="count">{{ remainingCount }}</span> 次
                </div>
                <div class="tool-btns">
                  <button class="ai-btn" @click="generateMessage">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                    </svg>
                    AI帮我写
                  </button>
                  <button class="send-btn" :disabled="!yoText.trim()" @click="$emit('submit', yoText)">
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Moment } from '@/data/community'
import { quickMessages, aiMessages } from '@/data/community'

const props = defineProps<{
  visible: boolean
  moment: Moment | null
  remainingCount: number
}>()

const emit = defineEmits<{
  'close': []
  'submit': [text: string]
}>()

const yoText = ref('')

// 解析用户元信息（提取年龄和学校）
const parseYoMeta = (meta: string): string => {
  const parts = meta.split('·').map(s => s.trim())
  if (parts.length >= 2) {
    const age = parts[0]
    const schoolOrLoc = parts[1]
    return `${age} · ${schoolOrLoc}`
  }
  return meta
}

// AI 帮我写
const generateMessage = () => {
  yoText.value = aiMessages[Math.floor(Math.random() * aiMessages.length)]
}

// 重置输入
watch(() => props.visible, (val) => {
  if (!val) {
    yoText.value = ''
  }
})
</script>

<style scoped>
.yo-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.yo-modal {
  background: white;
  border-radius: 16px 16px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 16px;
}

.yo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.yo-user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.yo-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.yo-user-detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.yo-nickname {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.yo-meta {
  font-size: 13px;
  color: #999;
}

.yo-close {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-messages {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.quick-msg-item {
  padding: 8px 16px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-msg-item:hover {
  background: #e8e8e8;
}

.quick-msg-item.active {
  background: #e8f5e9;
  color: #07c160;
  border: 1px solid #07c160;
}

.yo-input-area {
  background: #f8f8f8;
  border-radius: 12px;
  padding: 12px;
}

.yo-input {
  width: 100%;
  border: none;
  background: transparent;
  font-size: 15px;
  color: #333;
  resize: none;
  outline: none;
  line-height: 1.6;
}

.yo-input::placeholder {
  color: #999;
}

.input-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #eee;
}

.remaining-count {
  font-size: 13px;
  color: #999;
}

.remaining-count .count {
  color: #07c160;
  font-weight: 600;
}

.tool-btns {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ai-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.ai-btn:hover {
  background: #f5f5f5;
}

.send-btn {
  padding: 8px 24px;
  background: #07c160;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.send-btn:not(:disabled):hover {
  background: #06ad56;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
