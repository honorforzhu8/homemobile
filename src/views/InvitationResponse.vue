<template>
  <div class="invitation-response">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">邀请响应</div>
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

    <!-- 内容区域 -->
    <div v-else class="content">
      <!-- 用户信息卡片 -->
      <div class="user-card" v-if="invitationData">
        <div class="user-info">
          <div class="avatar-wrapper">
            <img :src="invitationData.userAvatar" class="user-avatar" alt="用户头像" />
            <div class="lock-icon">
              <v-icon size="16" color="white">mdi-lock</v-icon>
            </div>
          </div>
          <div class="user-details">
            <div class="user-name">{{ invitationData.userName }}</div>
            <div class="user-gender">
              <v-icon size="14" color="#2196f3">mdi-gender-male</v-icon>
              <span>男生</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 消息内容 -->
      <div class="message-section" v-if="invitationData">
        <div class="message-header">
          <span class="message-from">来自 {{ invitationData.userName }} 的消息：</span>
          <span class="message-date">{{ invitationData.date }}</span>
        </div>
        <div class="message-content">
          <div class="message-bubble">
            <div class="unlock-request">申请解锁信息</div>
          </div>
          <div class="original-message" v-if="invitationData.originalMessage">
            "{{ invitationData.originalMessage }}"
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons" v-if="invitationData">
        <button class="btn-unlock" @click="acceptUnlock">
          <v-icon size="20" color="white">mdi-lock-open-variant</v-icon>
          <span>接受解锁匿名身份</span>
        </button>
        
        <div class="btn-row">
          <button class="btn-accept" @click="acceptInvitation">
            <span>接受</span>
          </button>
          <button class="btn-reject" @click="rejectInvitation">
            <span>拒绝</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 确认弹窗 -->
    <v-dialog v-model="showConfirmDialog" max-width="280">
      <v-card class="confirm-dialog">
        <div class="confirm-title">确认{{ confirmAction === 'accept' ? '接受' : '拒绝' }}？</div>
        <div class="confirm-actions">
          <button class="btn-cancel" @click="showConfirmDialog = false">取消</button>
          <button class="btn-confirm" :class="confirmAction" @click="confirmActionHandler">确认</button>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'

const router = useRouter()
const route = useRoute()

// 邀请数据接口
interface InvitationData {
  id: number
  userName: string
  userAvatar: string
  userGender: 'male' | 'female'
  date: string
  originalMessage: string
  status: 'pending' | 'accepted' | 'rejected'
}

// 模拟 API 获取邀请数据
const fetchInvitationData = async (): Promise<InvitationData> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500))

  // 从路由参数获取消息内容
  const message = route.query.message as string || '周末有空一起吃饭吗？'

  return {
    id: 1,
    userName: '小明',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    userGender: 'male',
    date: '03月28日',
    originalMessage: message,
    status: 'pending'
  }
}

// 使用 Vue Query 获取数据
const { data: invitationData, isLoading, isError, refetch } = useQuery({
  queryKey: ['invitationData', route.query.message],
  queryFn: fetchInvitationData,
  staleTime: 5 * 60 * 1000,
  retry: 2
})

// 确认弹窗
const showConfirmDialog = ref(false)
const confirmAction = ref<'accept' | 'reject' | 'unlock'>('accept')

// 返回
const goBack = () => {
  router.back()
}

// 接受解锁
const acceptUnlock = () => {
  confirmAction.value = 'unlock'
  showConfirmDialog.value = true
}

// 接受邀请
const acceptInvitation = () => {
  confirmAction.value = 'accept'
  showConfirmDialog.value = true
}

// 拒绝邀请
const rejectInvitation = () => {
  confirmAction.value = 'reject'
  showConfirmDialog.value = true
}

// 确认操作
const confirmActionHandler = () => {
  showConfirmDialog.value = false
  
  switch (confirmAction.value) {
    case 'unlock':
      // 处理解锁逻辑
      console.log('接受解锁匿名身份')
      router.push(`/chat/${invitationData.value?.id}?unlocked=true`)
      break
    case 'accept':
      // 处理接受邀请
      console.log('接受邀请')
      router.push(`/chat/${invitationData.value?.id}?accepted=true`)
      break
    case 'reject':
      // 处理拒绝邀请
      console.log('拒绝邀请')
      goBack()
      break
  }
}
</script>

<style scoped>
.invitation-response {
  min-height: 100vh;
  background: #f5f7fa;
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
  background: #2196f3;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 内容区域 */
.content {
  flex: 1;
  padding: 16px;
}

/* 用户信息卡片 */
.user-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  width: 60px;
  height: 60px;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  filter: brightness(0.6);
}

.lock-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.user-gender {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #666;
}

/* 消息区域 */
.message-section {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.message-from {
  font-size: 14px;
  color: #666;
}

.message-date {
  font-size: 13px;
  color: #999;
}

.message-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message-bubble {
  position: relative;
  background: white;
  border-radius: 8px;
  padding: 12px 16px;
  border: 1px solid #e8e8e8;
}

.message-bubble::before {
  content: '';
  position: absolute;
  left: 0;
  top: 12px;
  width: 3px;
  height: 20px;
  background: #4caf50;
  border-radius: 0 2px 2px 0;
}

.unlock-request {
  font-size: 15px;
  color: #333;
  padding-left: 8px;
}

.original-message {
  font-size: 14px;
  color: #666;
  font-style: italic;
  padding-left: 8px;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn-unlock {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
}

.btn-unlock:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.btn-row {
  display: flex;
  gap: 12px;
}

.btn-accept {
  flex: 1;
  padding: 16px 24px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-accept:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.btn-reject {
  flex: 1;
  padding: 16px 24px;
  background: white;
  color: #f44336;
  border: 1px solid #f44336;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-reject:active {
  transform: scale(0.98);
  background: #fff5f5;
}

/* 确认弹窗 */
.confirm-dialog {
  padding: 24px;
  text-align: center;
  border-radius: 16px !important;
}

.confirm-title {
  font-size: 16px;
  color: #333;
  margin-bottom: 20px;
}

.confirm-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.btn-cancel {
  padding: 10px 24px;
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.btn-confirm {
  padding: 10px 24px;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.btn-confirm.accept {
  background: #4caf50;
}

.btn-confirm.reject {
  background: #f44336;
}

.btn-confirm.unlock {
  background: #2196f3;
}
</style>
