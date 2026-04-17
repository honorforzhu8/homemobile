<template>
  <div class="marriage-reports">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">测评报告</div>
      <button class="search-btn" @click="toggleSearch">
        <v-icon>mdi-magnify</v-icon>
      </button>
    </div>

    <!-- 搜索框 -->
    <div v-if="showSearch" class="search-container">
      <v-text-field
        v-model="searchQuery"
        placeholder="搜索报告名称"
        prepend-inner-icon="mdi-magnify"
        clearable
        hide-details
        variant="outlined"
        density="compact"
        class="search-input"
      />
    </div>

    <!-- 报告列表 -->
    <div class="reports-container">
      <div v-if="displayedReports.length === 0" class="empty-state">
        <v-icon size="60" color="#C7C7CC">mdi-file-document-outline</v-icon>
        <div class="empty-text">暂无测评报告</div>
      </div>

      <div v-else class="cards-list">
        <div
          v-for="report in displayedReports"
          :key="report.id"
          class="report-card"
          :style="{ borderLeftColor: report.color }"
          @click="viewReport(report)"
        >
          <div class="card-content">
            <div class="report-name">{{ report.name }}</div>
            <div class="report-desc">{{ report.description }}</div>
            <div class="report-meta">
              <span class="report-time">
                <v-icon size="12">mdi-clock-outline</v-icon>
                {{ report.time }}
              </span>
              <span v-if="report.isNew" class="new-badge">NEW</span>
            </div>
          </div>
          <div class="card-arrow">
            <v-icon color="#999">mdi-chevron-right</v-icon>
          </div>
        </div>
      </div>

      <!-- 加载更多按钮 -->
      <div v-if="hasMore" class="load-more-container">
        <v-btn
          class="load-more-btn"
          variant="outlined"
          @click="loadMore"
        >
          更多
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

interface Report {
  id: string
  name: string
  description: string
  time: string
  icon: string
  color: string
  category: string
  isNew?: boolean
}

const router = useRouter()
const showSearch = ref(false)
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = 10

// 模拟婚姻恋爱问卷报告数据
const allReports = ref<Report[]>([
  {
    id: '1',
    name: 'MBTI恋爱性格测评',
    description: '了解你的恋爱性格类型，找到最适合的另一半',
    time: '2026-03-27 14:30',
    icon: 'mdi-heart',
    color: '#FF6B8A',
    category: 'personality',
    isNew: true
  },
  {
    id: '2',
    name: '依恋类型测试报告',
    description: '探索你的依恋风格，改善亲密关系',
    time: '2026-03-26 10:15',
    icon: 'mdi-account-heart',
    color: '#8B7AD8',
    category: 'emotion'
  },
  {
    id: '3',
    name: '爱情语言测评',
    description: '发现你和伴侣的爱的表达方式',
    time: '2026-03-25 16:45',
    icon: 'mdi-chat-heart',
    color: '#FF9500',
    category: 'marriage'
  },
  {
    id: '4',
    name: '婚姻价值观匹配度',
    description: '评估你们的核心价值观契合程度',
    time: '2026-03-24 09:20',
    icon: 'mdi-ring',
    color: '#5856D6',
    category: 'marriage'
  },
  {
    id: '5',
    name: '情感需求分析报告',
    description: '深入了解你的情感需求和期待',
    time: '2026-03-23 11:00',
    icon: 'mdi-emoticon-happy',
    color: '#34C759',
    category: 'emotion'
  },
  {
    id: '6',
    name: '沟通风格测评',
    description: '识别你的沟通模式，提升亲密关系质量',
    time: '2026-03-22 15:30',
    icon: 'mdi-message-text',
    color: '#AF52DE',
    category: 'personality'
  },
  {
    id: '7',
    name: '亲密关系满意度评估',
    description: '全面评估你的亲密关系健康状况',
    time: '2026-03-21 08:45',
    icon: 'mdi-heart-circle',
    color: '#FF3B30',
    category: 'emotion'
  },
  {
    id: '8',
    name: '冲突处理风格测试',
    description: '了解你在关系中的冲突应对方式',
    time: '2026-03-20 13:20',
    icon: 'mdi-lightning-bolt',
    color: '#5AC8FA',
    category: 'personality'
  },
  {
    id: '9',
    name: '未来伴侣期待测评',
    description: '明确你对理想伴侣的期望和标准',
    time: '2026-03-19 17:00',
    icon: 'mdi-star',
    color: '#64D2FF',
    category: 'marriage'
  },
  {
    id: '10',
    name: '恋爱 readiness 评估',
    description: '测试你是否准备好开始一段新恋情',
    time: '2026-03-18 10:30',
    icon: 'mdi-check-circle',
    color: '#30B0C7',
    category: 'emotion'
  },
  {
    id: '11',
    name: '亲密关系恐惧测试',
    description: '探索你对亲密关系的潜在恐惧',
    time: '2026-03-17 14:15',
    icon: 'mdi-shield',
    color: '#32ADE6',
    category: 'personality'
  },
  {
    id: '12',
    name: '灵魂伴侣匹配度分析',
    description: '深度分析你们的灵魂契合程度',
    time: '2026-03-16 09:00',
    icon: 'mdi-cards-heart',
    color: '#FF6B8A',
    category: 'marriage',
    isNew: true
  },
])

// 根据搜索过滤后的报告
const filteredReports = computed(() => {
  let result = allReports.value

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(report =>
      report.name.toLowerCase().includes(query) ||
      report.description.toLowerCase().includes(query)
    )
  }

  return result
})

// 当前显示的报告
const displayedReports = computed(() => {
  return filteredReports.value.slice(0, currentPage.value * pageSize)
})

// 是否有更多报告
const hasMore = computed(() => {
  return displayedReports.value.length < filteredReports.value.length
})

function goBack() {
  router.back()
}

function toggleSearch() {
  showSearch.value = !showSearch.value
  if (!showSearch.value) {
    searchQuery.value = ''
  }
}

function viewReport(report: Report) {
  // 根据报告类型跳转到对应页面
  if (report.category === 'marriage' || report.category === 'emotion') {
    router.push(`/marriage-report/${report.id}`)
  } else {
    router.push(`/report/mbti`)
  }
}

function loadMore() {
  currentPage.value++
}
</script>

<style scoped lang="scss">
.marriage-reports {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn,
.search-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #1d1d1f;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #f2f2f7;
  }
}

.header-title {
  font-size: 18px;
  font-weight: 700;
  color: #1d1d1f;
}

.search-container {
  padding: 12px 20px;
  background: #ffffff;
  border-bottom: 1px solid #f2f2f7;
}

.search-input {
  :deep(.v-field) {
    border-radius: 12px;
    background: #f2f2f7;
  }
}

.reports-container {
  padding: 20px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;

  .empty-text {
    margin-top: 16px;
    font-size: 16px;
    color: #8e8e93;
  }
}

.cards-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.report-card {
  display: flex;
  align-items: center;
  padding: 16px;
  background: #ffffff;
  border-radius: 16px;
  border-left: 4px solid;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .card-content {
    flex: 1;
    margin-right: 12px;

    .report-name {
      font-size: 16px;
      font-weight: 600;
      color: #1d1d1f;
      margin-bottom: 4px;
    }

    .report-desc {
      font-size: 13px;
      color: #8e8e93;
      line-height: 1.4;
      margin-bottom: 8px;
    }

    .report-meta {
      display: flex;
      align-items: center;
      gap: 8px;

      .report-time {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #c7c7cc;
      }

      .new-badge {
        padding: 2px 8px;
        background: linear-gradient(135deg, #ff6b8a 0%, #ff8e8a 100%);
        color: white;
        font-size: 10px;
        font-weight: 700;
        border-radius: 10px;
      }
    }
  }

  .card-arrow {
    flex-shrink: 0;
  }
}

.load-more-container {
  display: flex;
  justify-content: center;
  margin-top: 24px;

  .load-more-btn {
    min-width: 120px;
    border-radius: 24px;
    text-transform: none;
    font-weight: 500;
  }
}
</style>
