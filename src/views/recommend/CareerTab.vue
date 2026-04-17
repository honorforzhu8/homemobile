<template>
  <div class="career-assessments">
    <!-- 测评列表 -->
    <div class="assessments-container">
      <div class="cards-list">
        <!-- 事业有成测评按钮 - 绿色卡片样式 -->
        <div class="achievement-btn" @click="startAchievementTest">
          <div class="btn-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div class="btn-content">
            <div class="btn-title">事业有成测评</div>
            <div class="btn-desc">综合评估你的事业成就指数与发展潜力</div>
          </div>
          <div class="btn-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>

        <!-- 其他测评卡片 -->
        <div
          v-for="item in otherAssessments"
          :key="item.id"
          class="assessment-card"
          :style="{ borderLeftColor: item.color }"
          @click="viewAssessment(item)"
        >
          <div class="card-content">
            <div class="card-title">{{ item.name }}</div>
            <div class="card-desc">{{ item.description }}</div>
            <div class="card-meta">
              <span class="card-time">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                {{ item.time }}
              </span>
            </div>
          </div>
          <div class="card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Assessment {
  id: string
  name: string
  description: string
  time: string
  color: string
}

// 其他测评列表
const otherAssessments = ref<Assessment[]>([
  {
    id: '2',
    name: '职业推荐',
    description: '探索你的认知功能偏好，发掘潜在职业优势',
    time: '2026-03-26 10:15',
    color: '#8B7AD8'
  },
  {
    id: '3',
    name: '工作价值观测评',
    description: '发现你在工作中最看重的价值因素',
    time: '2026-03-25 16:45',
    color: '#FF9500'
  },
  {
    id: '4',
    name: '职业性格分析报告',
    description: '深入了解你的职业性格特征和行为模式',
    time: '2026-03-24 09:20',
    color: '#5856D6'
  }
])

// 事业有成测评点击
const startAchievementTest = () => {
  router.push('/assessment?from=career')
}

// 查看测评详情
const viewAssessment = (item: Assessment) => {
  if (item.name === '职业推荐') {
    router.push('/jung-report/1')
  }
}
</script>

<style scoped>
.career-assessments {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 12px;
}

.assessments-container {
  max-width: 400px;
  margin: 0 auto;
}

.cards-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 事业有成测评按钮 - 绿色卡片样式 */
.achievement-btn {
  display: flex;
  align-items: center;
  background: #10b981;
  border-radius: 12px;
  padding: 16px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.achievement-btn:active {
  opacity: 0.9;
  transform: scale(0.98);
}

.btn-icon {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 14px;
  flex-shrink: 0;
}

.btn-icon svg {
  color: #ffffff;
}

.btn-content {
  flex: 1;
}

.btn-title {
  font-size: 17px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.btn-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.btn-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-arrow svg {
  color: #ffffff;
}

.assessment-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: all 0.2s ease;
}

.assessment-card:active {
  opacity: 0.9;
  transform: scale(0.98);
}

.card-content {
  flex: 1;
  margin-right: 8px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #1d1d1f;
  margin-bottom: 6px;
}

.card-desc {
  font-size: 13px;
  color: #8e8e93;
  line-height: 1.4;
  margin-bottom: 10px;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

.new-badge {
  padding: 2px 8px;
  background: #FF6B8A;
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 10px;
}

.card-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
