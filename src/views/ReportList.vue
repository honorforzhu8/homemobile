<template>
  <div class="report-list">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">性格报告</div>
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
        >
          <div class="card-content">
            <div class="report-name">{{ report.name }}</div>
            <div class="report-meta">
              <span class="report-time">
                <v-icon size="12">mdi-clock-outline</v-icon>
                {{ report.time }}
              </span>
            </div>
          </div>
          <v-btn
            class="view-btn"
            color="primary"
            size="small"
            @click="viewReport(report.id)"
          >
            查看报告
          </v-btn>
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
  time: string
  icon: string
  color: string
  status?: 'completed' | 'pending'
}

const router = useRouter()
const showSearch = ref(false)
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = 10

// 性格类测评报告数据（不含职业、婚姻、交友类）
const allReports = ref<Report[]>([
  { id: '1', name: 'MBTI性格类型报告', time: '2026-03-04 10:15', icon: 'mdi-account-heart', color: '#FF9500', status: 'completed' },
  { id: '2', name: '荣格八维认知功能报告', time: '2026-03-02 09:20', icon: 'mdi-brain', color: '#5856D6', status: 'pending' },
])

// 搜索过滤后的报告
const filteredReports = computed(() => {
  if (!searchQuery.value) return allReports.value
  const query = searchQuery.value.toLowerCase()
  return allReports.value.filter(report =>
    report.name.toLowerCase().includes(query)
  )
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

function viewReport(reportId: string) {
  // 根据报告ID跳转到对应报告页面
  if (reportId === '1') {
    // MBTI性格类型报告
    router.push('/report/mbti')
  } else if (reportId === '2') {
    // 荣格八维认知功能报告
    router.push('/jung-report/2')
  } else {
    // 其他报告
    router.push('/report/holland')
  }
}

function loadMore() {
  currentPage.value++
}
</script>

<style scoped lang="scss">
.report-list {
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
    background: #f5f5f7;
  }
}

.reports-container {
  padding: 16px 20px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.empty-text {
  margin-top: 16px;
  font-size: 16px;
  color: #8e8e93;
}

.cards-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.report-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border-left: 4px solid;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
}

.card-content {
  flex: 1;
  min-width: 0;
}

.report-name {
  font-size: 16px;
  font-weight: 600;
  color: #1d1d1f;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.report-meta {
  display: flex;
  align-items: center;
}

.report-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #8e8e93;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.pending {
  background: #fff2f0;
  color: #ff4d4f;
}

.view-btn {
  border-radius: 10px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  flex-shrink: 0;
}

.load-more-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.load-more-btn {
  border-radius: 12px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  padding: 8px 32px !important;
}
</style>
