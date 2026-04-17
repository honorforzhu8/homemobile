<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="report-modal-overlay" @click.self="$emit('close')">
        <Transition name="slide-up">
          <div v-if="visible" class="report-modal">
            <!-- 标题 -->
            <div class="report-header">
              <h3 class="report-title">请选择举报原因</h3>
              <p class="report-subtitle">- 匿名举报，请放心填写 -</p>
            </div>

            <!-- 举报原因列表 -->
            <div class="report-reasons">
              <div
                v-for="reason in reportReasons"
                :key="reason"
                class="reason-item"
                :class="{ selected: selectedReason === reason }"
                @click="selectReason(reason)"
              >
                {{ reason }}
              </div>
            </div>

            <!-- 取消按钮 -->
            <div class="report-cancel" @click="$emit('close')">取消</div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  close: []
  submit: [reason: string]
}>()

const reportReasons = [
  '头像、资料作假',
  '广告、营销',
  '疑似诈骗',
  '低俗色情',
  '谩骂攻击',
  '线下行为不端',
  '金钱往来纠纷',
  '诱导消费/赠予',
  '其他违规行为'
]

const selectedReason = ref('')

const selectReason = (reason: string) => {
  selectedReason.value = reason
  emit('submit', reason)
  emit('close')
}
</script>

<style scoped>
.report-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.report-modal {
  background: white;
  border-radius: 16px 16px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 80vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.report-header {
  padding: 24px 20px 16px;
  text-align: center;
}

.report-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.report-subtitle {
  font-size: 13px;
  color: #999;
  margin: 0;
}

.report-reasons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 16px 16px;
}

.reason-item {
  padding: 14px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 24px;
  font-size: 14px;
  color: #333;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: white;
}

.reason-item:active {
  background: #f5f5f5;
}

.reason-item.selected {
  border-color: #07c160;
  color: #07c160;
  background: #f0fff5;
}

.report-cancel {
  padding: 16px;
  text-align: center;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  border-top: 8px solid #f5f5f5;
  margin-top: 8px;
}

.report-cancel:active {
  background: #f5f5f5;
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
