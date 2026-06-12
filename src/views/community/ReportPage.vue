<template>
  <div class="report-page">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <h1 class="title">举报</h1>
    </div>

    <div class="content">
      <div class="section-title">请选择举报原因</div>
      
      <div class="reason-list">
        <div
          v-for="reason in reportReasons"
          :key="reason"
          class="reason-item"
          :class="{ active: selectedReason === reason }"
          @click="selectedReason = reason"
        >
          <span class="reason-text">{{ reason }}</span>
          <span v-if="selectedReason === reason" class="check-icon">✓</span>
        </div>
      </div>

      <div class="other-reason" v-if="selectedReason === '其他原因'">
        <textarea
          v-model="otherReason"
          class="other-textarea"
          placeholder="请详细描述举报原因..."
          rows="4"
        ></textarea>
      </div>

      <button class="submit-btn" :disabled="!canSubmit" @click="submitReport">
        提交举报
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const momentId = computed(() => route.query.momentId)

const reportReasons = [
  '发布不当内容',
  '虚假信息',
  '骚扰或辱骂',
  '广告营销',
  '色情低俗',
  '其他原因',
]

const selectedReason = ref('')
const otherReason = ref('')

const canSubmit = computed(() => {
  if (!selectedReason.value) return false
  if (selectedReason.value === '其他原因' && !otherReason.value.trim()) return false
  return true
})

const goBack = () => router.push('/community')

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const submitReport = () => {
  const reason = selectedReason.value === '其他原因' ? otherReason.value : selectedReason.value
  console.log('举报动态:', momentId.value, '原因:', reason)
  showToast(`已举报：${reason}`)
  goBack()
}
</script>

<style scoped>
.report-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: white;
}

.back-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.title {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  margin-right: 36px;
}

.content {
  padding: 20px;
}

.section-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 12px;
}

.reason-list {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
}

.reason-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
}

.reason-item:last-child {
  border-bottom: none;
}

.reason-item.active {
  color: #07c160;
}

.reason-text {
  font-size: 16px;
}

.check-icon {
  font-size: 18px;
  font-weight: bold;
}

.other-reason {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.other-textarea {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  resize: none;
  font-family: inherit;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
