<template>
  <div class="zhiyin-match">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">知音匹配</div>
      <button class="search-btn" @click="toggleSearch">
        <v-icon>mdi-magnify</v-icon>
      </button>
    </div>

    <!-- 搜索框 -->
    <div v-if="showSearch" class="search-container">
      <v-text-field
        v-model="searchQuery"
        placeholder="搜索匹配记录"
        prepend-inner-icon="mdi-magnify"
        clearable
        hide-details
        variant="outlined"
        density="compact"
        class="search-input"
      />
    </div>

    <!-- 匹配列表 -->
    <div class="match-container">
      <div v-if="displayedMatches.length === 0" class="empty-state">
        <v-icon size="60" color="#C7C7CC">mdi-heart-circle-outline</v-icon>
        <div class="empty-text">暂无匹配记录</div>
      </div>

      <div v-else class="cards-list">
        <div
          v-for="match in displayedMatches"
          :key="match.id"
          class="match-card"
          :style="{ borderLeftColor: match.color }"
          @click="viewMatch(match)"
        >
          <div class="card-content">
            <div class="match-name">{{ match.name }}</div>
            <div class="match-desc">{{ match.description }}</div>
            <div class="match-meta">
              <span class="match-time">
                <v-icon size="12">mdi-clock-outline</v-icon>
                {{ match.time }}
              </span>
              <span v-if="match.isNew" class="new-badge">NEW</span>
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

interface Match {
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

// 模拟知音匹配数据
const allMatches = ref<Match[]>([
  {
    id: '1',
    name: '灵魂知音匹配',
    description: '基于性格深度分析的知音匹配结果',
    time: '2026-04-10 14:30',
    icon: 'mdi-heart',
    color: '#FF6B8A',
    category: 'soul',
    isNew: true
  },
  {
    id: '2',
    name: '兴趣相投匹配',
    description: '发现与你兴趣相近的知音伙伴',
    time: '2026-04-09 10:15',
    icon: 'mdi-star',
    color: '#8B7AD8',
    category: 'interest'
  },
  {
    id: '3',
    name: '价值观契合分析',
    description: '深度价值观匹配度评估报告',
    time: '2026-04-08 16:45',
    icon: 'mdi-lightbulb',
    color: '#FF9500',
    category: 'value'
  },
  {
    id: '4',
    name: '沟通风格匹配',
    description: '找到沟通频率相近的知音',
    time: '2026-04-07 09:20',
    icon: 'mdi-message-text',
    color: '#5856D6',
    category: 'communication'
  },
  {
    id: '5',
    name: '成长型人格匹配',
    description: '寻找共同成长的知音伙伴',
    time: '2026-04-06 11:00',
    icon: 'mdi-trending-up',
    color: '#34C759',
    category: 'growth'
  },
  {
    id: '6',
    name: '情感共鸣分析',
    description: '情感需求匹配度深度解析',
    time: '2026-04-05 15:30',
    icon: 'mdi-emoticon',
    color: '#AF52DE',
    category: 'emotion'
  },
  {
    id: '7',
    name: '知音默契度测试',
    description: '测试你与潜在知音的默契程度',
    time: '2026-04-04 08:45',
    icon: 'mdi-handshake',
    color: '#FF3B30',
    category: 'rapport'
  },
  {
    id: '8',
    name: '思维方式匹配',
    description: '认知风格相似度分析报告',
    time: '2026-04-03 13:20',
    icon: 'mdi-brain',
    color: '#5AC8FA',
    category: 'thinking'
  },
  {
    id: '9',
    name: '生活理念契合度',
    description: '生活方式与理念匹配分析',
    time: '2026-04-02 17:00',
    icon: 'mdi-home-heart',
    color: '#64D2FF',
    category: 'lifestyle'
  },
  {
    id: '10',
    name: '精神共鸣测评',
    description: '精神层面契合度深度评估',
    time: '2026-04-01 10:30',
    icon: 'mdi-sparkles',
    color: '#30B0C7',
    category: 'spiritual'
  },
  {
    id: '11',
    name: '互补型匹配分析',
    description: '性格互补型知音匹配结果',
    time: '2026-03-31 14:15',
    icon: 'mdi-puzzle',
    color: '#32ADE6',
    category: 'complementary'
  },
  {
    id: '12',
    name: '知音亲密度评估',
    description: '现有知音关系亲密度分析',
    time: '2026-03-30 09:00',
    icon: 'mdi-heart-multiple',
    color: '#FF6B8A',
    category: 'intimacy',
    isNew: true
  },
])

// 根据搜索过滤后的匹配
const filteredMatches = computed(() => {
  let result = allMatches.value

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(match =>
      match.name.toLowerCase().includes(query) ||
      match.description.toLowerCase().includes(query)
    )
  }

  return result
})

// 当前显示的匹配
const displayedMatches = computed(() => {
  return filteredMatches.value.slice(0, currentPage.value * pageSize)
})

// 是否有更多匹配
const hasMore = computed(() => {
  return displayedMatches.value.length < filteredMatches.value.length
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

function viewMatch(match: Match) {
  // 根据匹配类型跳转到对应页面
  router.push(`/match-detail/${match.id}`)
}

function loadMore() {
  currentPage.value++
}
</script>

<style scoped lang="scss">
.zhiyin-match {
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

.match-container {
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

.match-card {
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

    .match-name {
      font-size: 16px;
      font-weight: 600;
      color: #1d1d1f;
      margin-bottom: 4px;
    }

    .match-desc {
      font-size: 13px;
      color: #8e8e93;
      line-height: 1.4;
      margin-bottom: 8px;
    }

    .match-meta {
      display: flex;
      align-items: center;
      gap: 8px;

      .match-time {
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
