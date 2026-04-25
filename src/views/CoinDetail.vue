<template>
  <div class="coin-detail-page">
    <!-- 顶部导航栏 -->
    <div class="app-bar">
      <div class="back-btn" @click="goBack">
        <v-icon icon="mdi-chevron-left" size="28" color="#333"></v-icon>
      </div>
      <div class="page-title">成家币明细</div>
      <div class="help-btn"></div>
    </div>

    <!-- 标签页切换 -->
    <div class="tab-bar">
      <div
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-item"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <div v-if="activeTab === tab.value" class="tab-line"></div>
      </div>
    </div>

    <!-- 明细列表 -->
    <div class="detail-list">
      <div
        v-for="(item, index) in filteredRecords"
        :key="index"
        class="detail-item"
      >
        <div class="item-left">
          <div class="item-title">{{ item.title }}</div>
          <div class="item-time">{{ item.time }}</div>
        </div>
        <div class="item-right" :class="{ income: item.type === 'income', expense: item.type === 'expense' }">
          {{ item.type === 'income' ? '+' : '-' }}{{ item.amount }}币
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="filteredRecords.length === 0" class="empty-state">
        <v-icon icon="mdi-receipt-text-outline" size="48" color="#ccc"></v-icon>
        <div class="empty-text">暂无记录</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 标签页数据
const tabs = [
  { label: '全部', value: 'all' },
  { label: '获取', value: 'income' },
  { label: '消耗', value: 'expense' },
]
const activeTab = ref('all')

// 明细记录数据
const records = [
  {
    title: '身份卡',
    time: '2026年04月03日 15:31',
    amount: 100,
    type: 'expense',
  },
  {
    title: '身份卡',
    time: '2026年04月03日 15:23',
    amount: 100,
    type: 'expense',
  },
  {
    title: '送悄悄话-给柠檬茶一',
    time: '2026年04月03日 11:51',
    amount: 100,
    type: 'expense',
  },
  {
    title: '消耗成家币',
    time: '2026年04月03日 11:42',
    amount: 200,
    type: 'expense',
  },
  {
    title: '充值',
    time: '2026年04月03日 11:42',
    amount: 500,
    type: 'income',
  },
  {
    title: '解锁合拍的人',
    time: '2026年03月27日 15:12',
    amount: 30,
    type: 'expense',
  },
  {
    title: '获取成家币',
    time: '2026年02月24日 11:20',
    amount: 34,
    type: 'income',
  },
]

// 根据标签筛选记录
const filteredRecords = computed(() => {
  if (activeTab.value === 'all') {
    return records
  }
  return records.filter(item => item.type === activeTab.value)
})

const goBack = () => {
  router.back()
}

const showHelp = () => {
  showToast('查看成家币使用帮助')
}
</script>

<style scoped lang="scss">
.coin-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

// 顶部导航栏
.app-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn,
.help-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

// 标签页
.tab-bar {
  display: flex;
  background: white;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 16px 0;
  font-size: 15px;
  color: #666;
  position: relative;
  cursor: pointer;
  transition: color 0.2s;

  &.active {
    color: #4CAF87;
    font-weight: 600;
  }
}

.tab-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #4CAF87;
  border-radius: 2px;
}

// 明细列表
.detail-list {
  padding: 8px 0;
}

.detail-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: white;
  border-bottom: 1px solid #f5f5f5;
}

.item-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-title {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.item-time {
  font-size: 13px;
  color: #999;
}

.item-right {
  font-size: 16px;
  font-weight: 600;

  &.income {
    color: #FF9800;
  }

  &.expense {
    color: #333;
  }
}

// 空状态
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 12px;
}

.empty-text {
  font-size: 14px;
  color: #999;
}
</style>
