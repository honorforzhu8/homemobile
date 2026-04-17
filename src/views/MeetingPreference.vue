<template>
  <div class="meeting-preference-view">
    <!-- 顶部导航栏 -->
    <v-app-bar elevation="0" color="white" height="56">
      <template #prepend>
        <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      </template>
      <template #title>
        <span class="page-title">编辑资料</span>
      </template>
    </v-app-bar>

    <div class="content">
      <!-- 标题区域 -->
      <div class="header-section">
        <h1 class="main-title">
          你觉得什么时候见面比较合适？
          <span class="highlight">见面</span>会让你感兴趣
        </h1>
        <p class="sub-title">积极见面可以明显提升脱单概率哦</p>
      </div>

      <!-- 选项列表 -->
      <div class="options-list">
        <div
          v-for="option in options"
          :key="option.value"
          class="option-item"
          @click="selectOption(option.value)"
        >
          <div class="option-content">
            <span class="option-icon">{{ option.icon }}</span>
            <span class="option-text">{{ option.label }}</span>
          </div>
          <v-icon
            v-if="option.value !== 'never'"
            size="20"
            color="#ccc"
          >
            mdi-chevron-right
          </v-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const options = [
  {
    value: 'soon',
    label: '希望尽快见面，不喜欢线上聊',
    icon: '📍',
  },
  {
    value: 'slow',
    label: '熟悉后再见面，我比较慢热',
    icon: '💬',
  },
  {
    value: 'never',
    label: '完全不接受见面',
    icon: '🚫',
  },
]

const selectOption = (value: string) => {
  // 跳转到活动选择页面
  if (value === 'soon' || value === 'slow') {
    router.push('/activity-select')
  }
  // 'never' 选项不跳转
}

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.meeting-preference-view {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-title {
  font-size: 17px;
  font-weight: 500;
  color: #333;
}

.content {
  padding: 16px;
}

.header-section {
  margin-bottom: 32px;
}

.main-title {
  font-size: 22px;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
  margin-bottom: 8px;
}

.highlight {
  color: #4CAF50;
  font-weight: 600;
}

.sub-title {
  font-size: 14px;
  color: #999;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background-color: #fff;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-item:active {
  opacity: 0.8;
}

.option-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.option-icon {
  font-size: 20px;
}

.option-text {
  font-size: 15px;
  color: #333;
}

.option-item.active {
  background-color: #f0f9f0;
  border: 1px solid #4CAF50;
}
</style>
