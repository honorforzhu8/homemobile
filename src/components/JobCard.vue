<template>
  <div class="job-card" :class="[`${grade}-grade`, { locked: true }]">
    <div class="job-content">
      <div class="job-header">
        <div class="job-title">{{ job.title }}</div>
        <div class="match-score" :class="`${grade}-score`">{{ job.match }}%</div>
      </div>
      <div class="job-description">{{ job.description }}</div>
      <div class="match-bar-container">
        <div class="match-bar-bg">
          <div class="match-bar" :class="`${grade}-bar`" :style="{ width: job.match + '%' }"></div>
        </div>
      </div>
      <span class="recommendation-tag" :class="`tag-${grade}`">{{ tagLabel }}</span>
    </div>
    <div class="job-lock-overlay">
      <div class="lock-icon">
        <v-icon size="32" color="white">mdi-lock</v-icon>
      </div>
      <div class="lock-text">解锁查看详情</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { JobItem } from '@/types'

const props = defineProps<{
  job: JobItem
  grade: 's' | 'a' | 'b' | 'c'
}>()

const tagLabel = computed(() => {
  const map = { s: '强力推荐', a: '重点推荐', b: '值得考虑', c: '不推荐' }
  return map[props.grade]
})
</script>

<style scoped>
.job-card {
  position: relative;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
}

.job-card.s-grade { background: linear-gradient(135deg, #fff7ed, #fef3c7); border: 1px solid #f59e0b; }
.job-card.a-grade { background: linear-gradient(135deg, #eff6ff, #e0f2fe); border: 1px solid #3b82f6; }
.job-card.b-grade { background: linear-gradient(135deg, #f0fdf4, #dcfce7); border: 1px solid #10b981; }
.job-card.c-grade { background: linear-gradient(135deg, #fef2f2, #fee2e2); border: 1px solid #ef4444; }

.job-content {
  padding: 16px;
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.job-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.match-score {
  font-size: 18px;
  font-weight: 700;
}

.s-score { color: #f59e0b; }
.a-score { color: #3b82f6; }
.b-score { color: #10b981; }
.c-score { color: #ef4444; }

.job-description {
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
}

.match-bar-container { margin-bottom: 10px; }
.match-bar-bg {
  height: 6px;
  background: rgba(0,0,0,0.08);
  border-radius: 3px;
  overflow: hidden;
}
.match-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.8s ease;
}
.s-bar { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
.a-bar { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
.b-bar { background: linear-gradient(90deg, #10b981, #34d399); }
.c-bar { background: linear-gradient(90deg, #ef4444, #f87171); }

.recommendation-tag {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 10px;
  font-weight: 600;
}
.tag-s { background: #fef3c7; color: #92400e; }
.tag-a { background: #dbeafe; color: #1e40af; }
.tag-b { background: #d1fae5; color: #065f46; }
.tag-c { background: #fee2e2; color: #991b1b; }

.job-lock-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(3px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.lock-text {
  color: white;
  font-size: 13px;
  font-weight: 500;
}
</style>
