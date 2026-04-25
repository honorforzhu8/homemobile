<template>
  <div class="check-in-page">
    <!-- 顶部标题栏 -->
    <div class="page-header">
      <div class="header-left">
        <button class="back-btn" @click="router.back()">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>
      </div>
      <div class="header-title">每日签到</div>
      <div class="header-right" style="width: 40px;"></div>
    </div>

    <!-- 签到内容 -->
    <div class="check-in-content">
      <!-- 标题 -->
      <div class="check-in-title">
        签到领成家币，您已经连续签到<span class="highlight">{{ consecutiveDays }}</span>天
      </div>

      <!-- 签到天数奖励 -->
      <div class="rewards-row">
        <div 
          v-for="(reward, index) in rewards" 
          :key="index"
          class="reward-item"
          :class="{ 
            'active': index < consecutiveDays,
            'today': index === consecutiveDays,
            'future': index > consecutiveDays 
          }"
        >
          <div class="heart-icon">❤️</div>
          <div class="reward-value">{{ reward.value }}</div>
          <div class="reward-day">{{ reward.label }}</div>
        </div>
      </div>

      <!-- 立即签到按钮 -->
      <button 
        class="check-in-btn"
        :class="{ 'checked': hasCheckedIn }"
        :disabled="hasCheckedIn"
        @click="handleCheckIn"
      >
        {{ hasCheckedIn ? '已签到' : '立即签到' }}
      </button>

      <!-- 提示文字 -->
      <div class="tips-text">
        tips：断签后将不再享受连签奖励，记得明日再来签到
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 连续签到天数
const consecutiveDays = ref(0)

// 是否已签到
const hasCheckedIn = ref(false)

// 签到奖励配置
const rewards = [
  { value: 5, label: '今天' },
  { value: 5, label: '第2天' },
  { value: 10, label: '第3天' },
  { value: 15, label: '第4天' },
  { value: 20, label: '第5天' },
  { value: 25, label: '第6天' },
  { value: 30, label: '第7天' },
]

// 处理签到
const handleCheckIn = () => {
  if (hasCheckedIn.value) {
    showToast('今天已经签到过了哦~')
    return
  }

  // 模拟签到成功
  hasCheckedIn.value = true
  consecutiveDays.value += 1
  showToast(`签到成功！获得 +${rewards[0].value} 成家币 🎉`)

  // TODO: 调用后端API保存签到状态
}

onMounted(() => {
  // TODO: 从后端获取签到状态
  // 模拟数据
  consecutiveDays.value = 0
  hasCheckedIn.value = false
})
</script>

<style scoped>
.check-in-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fff5f5 0%, #fff0f0 100%);
}

/* 顶部标题栏 */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}

.back-btn:hover {
  background: #f5f5f5;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

/* 签到内容 */
.check-in-content {
  padding: 24px 16px;
}

.check-in-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-bottom: 32px;
}

.highlight {
  color: #ff6b6b;
  font-weight: 700;
}

/* 奖励行 */
.rewards-row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 40px;
}

.reward-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 4px;
  background: #fff;
  border-radius: 12px;
  border: 2px solid transparent;
  transition: all 0.3s;
}

.reward-item.active {
  background: #fff0f0;
  border-color: #ff6b6b;
}

.reward-item.today {
  background: #fff0f0;
  border-color: #ff6b6b;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2);
}

.reward-item.future {
  opacity: 0.6;
}

.heart-icon {
  font-size: 24px;
}

.reward-value {
  font-size: 16px;
  font-weight: 700;
  color: #ff6b6b;
}

.reward-day {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

/* 签到按钮 */
.check-in-btn {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #e8c4a0 0%, #d4a574 100%);
  color: #5d4037;
  border: none;
  border-radius: 30px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 20px;
  transition: all 0.3s;
}

.check-in-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.check-in-btn.checked {
  background: #e0e0e0;
  color: #999;
  cursor: not-allowed;
}

/* 提示文字 */
.tips-text {
  text-align: center;
  font-size: 13px;
  color: #999;
  line-height: 1.6;
}
</style>
