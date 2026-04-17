<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
        <Transition name="slide-up">
          <div v-if="modelValue" class="modal-content">
            <!-- 标题区 -->
            <div class="modal-header">
              <h2 class="modal-title">查看对方资料</h2>
              <p class="modal-subtitle">送出喜欢，即可开聊</p>
            </div>

            <!-- 用户卡片 -->
            <div class="user-card">
              <div class="avatar-wrapper">
                <img 
                  :src="user?.photo || 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop'" 
                  class="user-avatar" 
                  alt="avatar"
                />
                <div class="lock-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                </div>
              </div>
              <div class="user-info">
                <div class="user-status">8小时前在线 · 同行业</div>
                <div class="user-common">运动喜好相同！</div>
              </div>
            </div>

            <!-- 底部按钮 -->
            <div class="modal-footer">
              <button class="chat-btn" @click="startChat">
                <span class="vip-badge">VIP</span>
                <span>立即开聊</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  user?: {
    id: number
    nickname: string
    photo: string
    location: string
    zodiac: string
  } | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'subscribe'): void
}>()

const closeModal = () => {
  emit('update:modelValue', false)
}

const startChat = () => {
  emit('subscribe')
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
  background: rgba(0, 0, 0, 0.5);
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
  padding: 24px 20px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 标题区 */
.modal-header {
  text-align: center;
}

.modal-title {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
}

.modal-subtitle {
  font-size: 14px;
  color: #999;
}

/* 用户卡片 */
.user-card {
  background: #f5f5f5;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  width: 60px;
  height: 60px;
  flex-shrink: 0;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  filter: blur(4px);
}

.lock-icon {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 24px;
  height: 24px;
  background: #4caf50;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}

.user-info {
  flex: 1;
}

.user-status {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.user-common {
  font-size: 13px;
  color: #999;
}

/* 底部按钮 */
.modal-footer {
  padding-top: 8px;
}

.chat-btn {
  width: 100%;
  padding: 16px;
  background: #1a1a2e;
  color: white;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
}

.chat-btn:active {
  transform: scale(0.98);
}

.vip-badge {
  background: linear-gradient(135deg, #4caf50, #66bb6a);
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
