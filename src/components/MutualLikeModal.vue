<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
        <Transition name="slide-up">
          <div v-if="modelValue" class="modal-content">
            <!-- 拖动条 -->
            <div class="drag-bar"></div>

            <!-- 标题区 -->
            <div class="modal-header">
              <h2 class="modal-title">相互喜欢</h2>
              <p class="modal-subtitle">{{ user?.status || '2分钟前在线' }} · {{ user?.tag || '体制内' }}，ta也喜欢你</p>
            </div>

            <!-- 双头像区域 -->
            <div class="avatars-section">
              <div class="avatar-item">
                <img 
                  :src="user?.photo || 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop'" 
                  class="avatar-img" 
                  alt="user"
                />
              </div>
              <div class="heart-center">
                <v-icon size="28" color="#ff4757">mdi-heart</v-icon>
              </div>
              <div class="avatar-item">
                <img 
                  :src="currentUserAvatar" 
                  class="avatar-img" 
                  alt="me"
                />
              </div>
            </div>

            <!-- 提示文字 -->
            <div class="hint-text">开通会员，即刻与ta配对聊天</div>

            <!-- 按钮组 -->
            <div class="modal-actions">
              <button class="action-btn-primary" @click="goToChat">
                <span>去打招呼</span>
              </button>
              <button class="action-btn-text" @click="closeModal">
                <span>稍后再聊</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  modelValue: boolean
  user?: {
    id: number
    nickname: string
    photo: string
    status?: string
    tag?: string
  } | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'goToVip'): void
}>()

const router = useRouter()

// 当前用户头像（可以从用户存储中获取）
const currentUserAvatar = computed(() => {
  // 这里可以从 pinia store 或其他状态管理获取当前用户头像
  return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop'
})

const closeModal = () => {
  emit('update:modelValue', false)
}

const goToChat = () => {
  // 跳转到会员页面
  emit('goToVip')
  closeModal()
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
}

.modal-content {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 20px 20px 0 0;
  padding: 16px 24px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 拖动条 */
.drag-bar {
  width: 40px;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  margin-bottom: 20px;
}

/* 标题区 */
.modal-header {
  text-align: center;
  margin-bottom: 24px;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.modal-subtitle {
  font-size: 14px;
  color: #999;
}

/* 双头像区域 */
.avatars-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}

.avatar-item {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.heart-center {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin: 0 -8px;
  z-index: 1;
}

/* 提示文字 */
.hint-text {
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
}

/* 按钮组 */
.modal-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn-primary {
  width: 100%;
  padding: 14px 24px;
  background: #1a1a2e;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.action-btn-text {
  width: 100%;
  padding: 12px 24px;
  background: transparent;
  color: #999;
  border: none;
  font-size: 14px;
  cursor: pointer;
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
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
