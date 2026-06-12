<template>
  <div class="soul-test-section">
    <div class="soul-test-notice">
      <div class="notice-text">
        <div>请先完成以下测评</div>
        <div>荣格认知功能八维测评</div>
        <div>亲密关系测评</div>
        <div>爱情风格测评</div>
      </div>
    </div>

    <div class="soul-test-section-header">
      <div class="section-title">推荐测评</div>
    </div>

    <div class="soul-test-cards">
      <div class="soul-test-card-item">
        <div class="card-header">
          <div class="card-title">荣格认知功能八维测评</div>
          <v-btn class="start-btn" color="primary" @click="startSoulTest('jung')">
            <v-icon start>mdi-play-circle</v-icon>
            开始测评
          </v-btn>
        </div>
      </div>

      <div class="soul-test-card-item">
        <div class="card-header">
          <div class="card-title">亲密关系</div>
        </div>
        <div class="card-footer">
          <div class="status">
            <v-icon size="14">mdi-clock-outline</v-icon>
            未完成
          </div>
          <v-btn class="continue-btn" color="primary" @click="startSoulTest('intimacy')">
            <v-icon start>mdi-play</v-icon>
            继续测评
          </v-btn>
        </div>
      </div>

      <div class="soul-test-card-item">
        <div class="card-header">
          <div class="card-title">爱情风格</div>
          <v-btn class="start-btn" color="primary" @click="startSoulTest('loveStyle')">
            <v-icon start>mdi-play-circle</v-icon>
            开始测评
          </v-btn>
        </div>
      </div>

      <div class="soul-test-card-item locked-card">
        <div class="card-header">
          <div class="card-title">婚恋价值</div>
          <v-btn class="locked-btn" disabled @click="showSoulTestUnlockModal = true">
            <v-icon start>mdi-lock</v-icon>
            未解锁
          </v-btn>
        </div>
      </div>

      <div class="inspiring-text">
        <v-icon color="#FF9500">mdi-heart</v-icon>
        择一人，爱一生，懂彼此
      </div>
    </div>

    <v-divider class="my-4" />

    <div class="soul-test-bottom-nav">
      <button class="nav-item active" @click="goToSoulTestReports">
        <v-icon>mdi-chart-bar</v-icon>
        <span>查看报告</span>
      </button>
      <button class="nav-item" @click="goToSoulMatch">
        <v-icon>mdi-heart-circle</v-icon>
        <span>心印匹配</span>
      </button>
    </div>

    <div class="soul-test-footer">
      情感测评中心 © 2024 | 专业心理测评
    </div>

    <v-dialog v-model="showSoulTestUnlockModal" max-width="350">
      <v-card class="unlock-modal-content">
        <div class="unlock-icon">
          <v-icon size="60" color="#FF9500">mdi-lock</v-icon>
        </div>
        <div class="unlock-title">测评未解锁</div>
        <div class="unlock-message">
          完成前三个测评后，即可解锁「婚恋价值」测评。
          <br />
          请先完成荣格认知功能八维、亲密关系和爱情风格测评。
        </div>
        <v-btn class="unlock-btn" color="warning" block @click="showSoulTestUnlockModal = false">
          我知道了
        </v-btn>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

const showSoulTestUnlockModal = ref(false)

const startSoulTest = (testId: string) => {
  const query = new URLSearchParams()
  query.set('from', 'xinyin')
  if (testId === 'intimacy') query.set('continue', 'true')
  router.push(`/assessment/${testId}?${query.toString()}`)
}

const goToSoulTestReports = () => {
  // 心印测试入口 - 跳转到性格测评列表
  router.push('/assessment?from=xinyin')
}

const goToSoulMatch = () => {
  router.push('/marriage-reports')
}
</script>

<style scoped>
.soul-test-section {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 16px;
  max-height: calc(100vh - 180px);
  overflow-y: auto;
  scrollbar-width: none;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
}

.soul-test-section::-webkit-scrollbar {
  display: none;
}

.soul-test-notice {
  background: linear-gradient(135deg, #00acc1 0%, #26c6da 100%);
  border: none;
  border-radius: 16px;
  padding: 16px;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  box-shadow: 0 4px 12px rgba(0, 172, 193, 0.25);
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.soul-test-notice .notice-text {
  text-align: left;
  line-height: 1.8;
}

.soul-test-notice .notice-text div {
  padding: 2px 0;
}

.soul-test-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0 15px 0;
  padding-bottom: 10px;
  border-bottom: 1px solid #f2f2f7;
}

.soul-test-section-header .section-title {
  font-size: 20px;
  font-weight: 700;
  color: #1d1d1f;
}

.soul-test-cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.soul-test-card-item {
  background: #ffffff;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.soul-test-card-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(to bottom, #007AFF, #34C759);
}

.soul-test-card-item:nth-child(2)::before {
  background: linear-gradient(to bottom, #FF9500, #FF2D55);
}

.soul-test-card-item:nth-child(3)::before {
  background: linear-gradient(to bottom, #5856D6, #AF52DE);
}

.soul-test-card-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.soul-test-card-item.locked-card::before {
  background: linear-gradient(to bottom, #C7C7CC, #8E8E93);
}

.soul-test-card-item.locked-card .card-title {
  color: #8e8e93;
}

.soul-test-card-item .card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.soul-test-card-item .card-title {
  font-size: 18px;
  font-weight: 700;
  color: #1d1d1f;
}

.soul-test-card-item .card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f2f2f7;
}

.soul-test-card-item .status {
  font-size: 13px;
  font-weight: 600;
  color: #FF3B30;
  padding: 5px 12px;
  background: rgba(255, 59, 48, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.soul-test-card-item .start-btn {
  background: linear-gradient(90deg, #007AFF, #34C759) !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.soul-test-card-item .continue-btn {
  background: linear-gradient(90deg, #007AFF, #34C759) !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  min-width: 100px !important;
}

.soul-test-card-item .locked-btn {
  background: linear-gradient(90deg, #C7C7CC, #8E8E93) !important;
  border-radius: 12px !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.inspiring-text {
  text-align: center;
  margin-top: 20px;
  padding: 15px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 12px;
  font-size: 16px;
  color: #e91e63;
  font-weight: 600;
  letter-spacing: 1px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(233, 30, 99, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.soul-test-bottom-nav {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: #ffffff;
  border-top: 1px solid #f2f2f7;
  padding: 12px 0;
  margin-top: 20px;
  border-radius: 16px;
}

.soul-test-bottom-nav .nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px 24px;
  border-radius: 12px;
  transition: all 0.2s ease;
  background: none;
  border: none;
  color: #8e8e93;
  font-size: 12px;
  font-weight: 500;
  flex: 1;
  margin: 0 5px;
}

.soul-test-bottom-nav .nav-item:hover {
  background: #f2f2f7;
}

.soul-test-bottom-nav .nav-item.active {
  color: #007AFF;
  background: rgba(0, 122, 255, 0.1);
}

.soul-test-footer {
  text-align: center;
  color: #8e8e93;
  font-size: 13px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #f2f2f7;
}

.unlock-modal-content {
  padding: 30px;
  text-align: center;
  border-radius: 24px !important;
}

.unlock-icon {
  margin-bottom: 20px;
}

.unlock-title {
  font-size: 24px;
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 10px;
}

.unlock-message {
  font-size: 16px;
  color: #8e8e93;
  margin-bottom: 25px;
  line-height: 1.5;
}

.unlock-btn {
  background: linear-gradient(90deg, #FF9500, #FF2D55) !important;
  border-radius: 16px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  padding: 14px 24px !important;
}
</style>
