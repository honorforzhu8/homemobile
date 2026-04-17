<template>
  <div class="activity-select-view">
    <!-- 顶部导航栏 -->
    <v-app-bar elevation="0" color="white" height="56">
      <template #prepend>
        <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      </template>
      <template #title>
        <span class="page-title">编辑资料</span>
      </template>
      <template #append>
        <v-btn
          variant="flat"
          color="grey-lighten-2"
          size="small"
          rounded="lg"
          class="save-btn"
          :disabled="selectedActivities.length === 0"
          @click="saveActivities"
        >
          保存
        </v-btn>
      </template>
    </v-app-bar>

    <div class="content">
      <!-- 标题区域 -->
      <div class="header-section">
        <h1 class="main-title">
          邀约<span class="highlight">什么活动</span>会让你感兴趣
        </h1>
        <p class="sub-title">最多选择5个活动类型({{ selectedActivities.length }}/5)</p>
      </div>

      <!-- 活动类型网格 -->
      <div class="activity-grid">
        <div
          v-for="activity in activities"
          :key="activity.id"
          class="activity-item"
          :class="{ active: selectedActivities.includes(activity.id) }"
          @click="toggleActivity(activity.id)"
        >
          <span class="activity-icon">{{ activity.icon }}</span>
          <span class="activity-name">{{ activity.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const activities = [
  { id: 1, name: '吃饭', icon: '🍽️' },
  { id: 2, name: '喝杯咖啡', icon: '☕' },
  { id: 3, name: '看场电影', icon: '🎬' },
  { id: 4, name: '桌游&剧本杀', icon: '🎲' },
  { id: 5, name: '密室逃脱', icon: '🧭' },
  { id: 6, name: '散步逛街', icon: '🌆' },
  { id: 7, name: '打羽毛球', icon: '🏸' },
  { id: 8, name: '打网球', icon: '🎾' },
  { id: 9, name: '滑雪', icon: '⛷️' },
  { id: 10, name: '跑步', icon: '🏃' },
  { id: 11, name: '骑行', icon: '🚴' },
  { id: 12, name: '脱口秀', icon: '👑' },
  { id: 13, name: 'live house', icon: '🎵' },
  { id: 14, name: '看展', icon: '🎫' },
  { id: 15, name: '玩飞盘', icon: '🥏' },
  { id: 16, name: '打桌球', icon: '🎱' },
  { id: 17, name: '手工diy', icon: '🧵' },
  { id: 18, name: '户外运动', icon: '🏕️' },
]

const selectedActivities = ref<number[]>([])

const toggleActivity = (id: number) => {
  const index = selectedActivities.value.indexOf(id)
  if (index > -1) {
    selectedActivities.value.splice(index, 1)
  } else if (selectedActivities.value.length < 5) {
    selectedActivities.value.push(id)
  }
}

const saveActivities = () => {
  // 保存选择的活动类型
  console.log('Selected activities:', selectedActivities.value)
  router.back()
}

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.activity-select-view {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-title {
  font-size: 17px;
  font-weight: 500;
  color: #333;
}

.save-btn {
  font-size: 14px;
  font-weight: 500;
}

.content {
  padding: 16px;
}

.header-section {
  margin-bottom: 24px;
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

.activity-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.activity-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 8px;
  background-color: #fff;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.activity-item:active {
  opacity: 0.8;
}

.activity-item.active {
  background-color: #f0f9f0;
  border-color: #4CAF50;
}

.activity-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.activity-name {
  font-size: 13px;
  color: #333;
  text-align: center;
}

.activity-item.active .activity-name {
  color: #4CAF50;
  font-weight: 500;
}
</style>
