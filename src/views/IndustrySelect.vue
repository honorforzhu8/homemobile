<template>
  <div class="industry-select-view">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      <div class="step-indicators">
        <span class="dot active"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
      <div class="placeholder"></div>
    </div>

    <!-- 标题 -->
    <h1 class="page-title">你是什么行业的？</h1>

    <!-- 行业选项列表 -->
    <div class="options-list">
      <div
        v-for="item in industries"
        :key="item"
        :class="['option-item', { active: selected === item }]"
        @click="selectIndustry(item)"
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
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const selected = ref('')

// 行业数据
const industries = [
  '学生',
  'IT/互联网',
  '教育/科研',
  '政府机构',
  '金融/银行/保险',
  '医疗/健康',
  '房地产/建筑',
  '制造/生产',
  '贸易/零售',
  '传媒/广告/文化',
  '酒店/旅游/餐饮',
  '交通运输/物流',
  '能源/环保',
  '农林牧渔',
  '法律/咨询',
  '艺术/设计',
  '体育/健身',
  '其他'
]

// 如果有传入的行业，默认选中
if (route.query.current) {
  selected.value = route.query.current as string
}

const selectIndustry = (item: string) => {
  selected.value = item
}

const confirm = () => {
  // 返回上一页并传递选择
  router.back()
  // 使用 sessionStorage 传递数据
  sessionStorage.setItem('selectedIndustry', selected.value)
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.industry-select-view {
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

  .placeholder {
    width: 48px;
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

.options-list {
  flex: 1;
  padding: 0 24px;
  overflow-y: auto;
}

.option-item {
  padding: 16px 24px;
  margin-bottom: 8px;
  border-radius: 12px;
  font-size: 16px;
  color: #666;
  text-align: center;
  background: #f5f5f5;
  cursor: pointer;
  transition: all 0.2s;

  &:active {
    transform: scale(0.98);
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
