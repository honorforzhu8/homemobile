<template>
  <div class="more-actions-modal-wrapper">
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
          <Transition name="slide-up">
            <div
              :key="showUnlikeReasonModal ? 'reason' : 'actions'"
              class="modal-content"
              :class="{ 'reason-modal-content': showUnlikeReasonModal }"
            >
              <!-- 操作按钮列表 -->
              <template v-if="!showUnlikeReasonModal">
                <div class="action-list">
                  <button class="action-btn" @click="handleShare">
                    <span class="action-icon share-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="18" cy="5" r="3"/>
                        <circle cx="6" cy="12" r="3"/>
                        <circle cx="18" cy="19" r="3"/>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                      </svg>
                    </span>
                    <span class="action-text">分享</span>
                  </button>

                  <button class="action-btn" @click="handleFollow">
                    <span class="action-icon follow-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </span>
                    <span class="action-text">关注</span>
                  </button>

                  <button class="action-btn" @click="openUnlikeReasonModal">
                    <span class="action-icon like-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </span>
                    <span class="action-text">取消喜欢</span>
                  </button>

                  <button class="action-btn" @click="handleHideMoments">
                    <span class="action-icon hide-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    </span>
                    <span class="action-text">不看她的动态</span>
                  </button>

                  <button class="action-btn" @click="handleReport">
                    <span class="action-icon report-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                        <line x1="4" y1="22" x2="4" y2="15"/>
                      </svg>
                    </span>
                    <span class="action-text">举报</span>
                  </button>
                </div>

                <!-- 取消按钮 -->
                <div class="cancel-area">
                  <button class="cancel-btn" @click="closeModal">取消</button>
                </div>
              </template>

              <!-- 取消喜欢原因选择弹窗 -->
              <template v-else>
                <div class="reason-title">请选择取消喜欢的原因</div>
                <div class="reason-list">
                  <button
                    v-for="reason in unlikeReasons"
                    :key="reason"
                    class="reason-item"
                    @click="confirmUnlike(reason)"
                  >
                    {{ reason }}
                  </button>
                </div>
                <div class="cancel-area">
                  <button class="cancel-btn" @click="closeUnlikeReasonModal">取消</button>
                </div>
              </template>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'share'): void
  (e: 'follow'): void
  (e: 'like', reason?: string): void
  (e: 'hideMoments'): void
  (e: 'report'): void
}>()

// 取消喜欢原因弹窗状态
const showUnlikeReasonModal = ref(false)

// 取消喜欢的原因列表
const unlikeReasons = [
  '不说话/不回复消息',
  '言语让我不适',
  '本人与资料不相符',
  '接触后发现不合适',
  '其他'
]

const closeModal = () => {
  emit('update:modelValue', false)
}

// 打开取消喜欢原因弹窗
const openUnlikeReasonModal = () => {
  showUnlikeReasonModal.value = true
}

// 关闭取消喜欢原因弹窗
const closeUnlikeReasonModal = () => {
  showUnlikeReasonModal.value = false
}

// 确认取消喜欢
const confirmUnlike = (reason: string) => {
  emit('like', reason)
  showUnlikeReasonModal.value = false
  closeModal()
}

const handleShare = () => {
  emit('share')
  closeModal()
}

const handleFollow = () => {
  emit('follow')
  closeModal()
}

const handleHideMoments = () => {
  emit('hideMoments')
  closeModal()
}

const handleReport = () => {
  emit('report')
  closeModal()
}
</script>

<style scoped>
.more-actions-modal-wrapper {
  display: none;
}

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
  background: #f5f5f5;
  border-radius: 16px 16px 0 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 操作按钮列表 */
.action-list {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.action-btn {
  width: 100%;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  border: none;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:last-child {
  border-bottom: none;
}

.action-btn:active {
  background: #f5f5f5;
}

.action-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #07c160;
}

.action-icon.share-icon {
  color: #07c160;
}

.action-icon.follow-icon {
  color: #1890ff;
}

.action-icon.like-icon {
  color: #ff6b9d;
}

.action-icon.hide-icon {
  color: #666;
}

.action-icon.report-icon {
  color: #ff4d4f;
}

.action-text {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

/* 取消按钮 */
.cancel-area {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

.cancel-btn {
  width: 100%;
  padding: 16px;
  background: white;
  border: none;
  font-size: 16px;
  color: #666;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.cancel-btn:active {
  background: #f5f5f5;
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

/* 取消喜欢原因弹窗 */
.reason-modal-content {
  padding-bottom: 0;
}

.reason-title {
  padding: 20px 16px 12px;
  font-size: 14px;
  color: #999;
  text-align: center;
}

.reason-list {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.reason-item {
  width: 100%;
  padding: 16px;
  background: white;
  border: none;
  border-bottom: 1px solid #f0f0f0;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  transition: background 0.2s;
  text-align: center;
}

.reason-item:last-child {
  border-bottom: none;
}

.reason-item:active {
  background: #f5f5f5;
}
</style>
