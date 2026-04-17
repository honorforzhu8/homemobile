<template>
  <div class="job-select-view">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      <div class="step-indicators">
        <span class="dot"></span>
        <span class="dot active"></span>
        <span class="dot"></span>
      </div>
      <v-btn variant="text" class="skip-btn" @click="skip">跳过</v-btn>
    </div>

    <!-- 标题 -->
    <h1 class="page-title">你的职业是？</h1>

    <!-- 搜索输入框 -->
    <div class="search-box">
      <input
        v-model="searchText"
        type="text"
        placeholder="搜索职业"
        class="search-input"
        @input="onSearch"
      >
    </div>

    <!-- 职业选项列表 -->
    <div class="options-list">
      <div
        v-for="item in filteredJobs"
        :key="item"
        :class="['option-item', { active: selected === item }]"
        @click="selectJob(item)"
      >
        {{ item }}
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-button">
      <v-btn
        :color="selected ? 'success' : 'grey-lighten-2'"
        rounded="pill"
        size="large"
        :disabled="!selected"
        @click="confirm"
      >
        下一步
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const selected = ref('')
const searchText = ref('')

// 职业数据
const jobs = [
  '研发',
  '产品经理',
  'UI/UX设计师',
  '前端开发',
  '后端开发',
  '算法工程师',
  '测试工程师',
  '运维工程师',
  '数据分析师',
  '人工智能工程师',
  '区块链工程师',
  '嵌入式开发',
  '安全工程师',
  '技术总监',
  'CTO/技术VP',
  '运营',
  '市场专员',
  '销售',
  '客户经理',
  '商务拓展',
  '品牌经理',
  '公关经理',
  '内容运营',
  '新媒体运营',
  '活动策划',
  'SEO/SEM专员',
  '人力资源',
  '财务',
  '会计',
  '审计',
  '法务',
  '行政',
  '采购',
  '物流管理',
  '质量管理',
  '项目管理',
  '教师',
  '教授/研究员',
  '医生',
  '护士',
  '药剂师',
  '心理咨询师',
  '律师',
  '会计师',
  '咨询顾问',
  '翻译',
  '记者/编辑',
  '摄影师',
  '导演/编导',
  '演员/模特',
  '音乐人',
  '画家/设计师',
  '厨师',
  '健身教练',
  '司机',
  '服务员',
  '保安',
  '保洁',
  '家政',
  '建筑工人',
  '维修工',
  '电工',
  ' plumber/水暖工',
  '个体经营',
  '自由职业',
  '待业',
  '退休',
  '其他'
]

const filteredJobs = computed(() => {
  if (!searchText.value) return jobs
  return jobs.filter(job => job.toLowerCase().includes(searchText.value.toLowerCase()))
})

// 如果有传入的职业，默认选中
if (route.query.current) {
  selected.value = route.query.current as string
}

const selectJob = (item: string) => {
  selected.value = item
}

const onSearch = () => {
  // 搜索时自动取消选择
  selected.value = ''
}

const confirm = () => {
  router.back()
  sessionStorage.setItem('selectedJob', selected.value)
}

const skip = () => {
  router.back()
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.job-select-view {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 0;

  .skip-btn {
    font-size: 14px;
    color: #666;
  }
}

.step-indicators {
  display: flex;
  gap: 8px;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #e0e0e0;

    &.active {
      background: #4caf50;
    }
  }
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #191919;
  margin: 32px 24px 24px;
}

.search-box {
  padding: 0 24px 16px;

  .search-input {
    width: 100%;
    padding: 16px 20px;
    border-radius: 12px;
    border: none;
    background: #f5f5f5;
    font-size: 16px;
    outline: none;

    &::placeholder {
      color: #999;
    }
  }
}

.options-list {
  flex: 1;
  padding: 0 24px;
  overflow-y: auto;
}

.option-item {
  padding: 14px 20px;
  margin-bottom: 4px;
  border-radius: 8px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;

  &:active {
    background: #f0f0f0;
  }

  &.active {
    background: #e8f5e9;
    color: #2e7d32;
    font-weight: 500;
  }
}

.bottom-button {
  padding: 16px 24px 32px;
  display: flex;
  justify-content: flex-end;

  .v-btn {
    min-width: 120px;
  }
}
</style>
