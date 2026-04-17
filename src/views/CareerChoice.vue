<template>
  <div class="career-choice-view">
    <!-- 菜单栏 -->
    <div class="menu-container">
      <div class="menu">
        <div
          v-for="item in menuItems"
          :key="item.key"
          class="menu-item"
          :class="{ active: activeMenu === item.key }"
          @click="handleMenuClick(item.key)"
        >
          {{ item.label }}
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="content">
      <!-- 每个菜单对应的横向滑动卡片区域 -->
      <div
        v-for="(cards, key) in menuCardsData"
        :key="key"
        class="menu-cards-section"
        :class="{ active: activeMenu === key }"
      >
        <h2 class="section-title">{{ getMenuLabel(key) }}精选</h2>
        <div class="cards-container">
          <div v-for="card in cards" :key="card.id" class="card">
            <div class="card-header">
              <h3 class="card-title">{{ card.title }}</h3>
              <p class="card-subtitle">{{ card.subtitle }}</p>
            </div>
            <div class="card-content">{{ card.content }}</div>
            <div class="card-body">
              <div class="user-info">
                <div class="avatar">{{ card.avatar }}</div>
                <div class="user-details">
                  <div class="username">{{ card.username }}</div>
                  <div class="user-title">{{ card.userTitle }}</div>
                </div>
              </div>
              <button class="like-btn" :class="{ liked: card.isLiked }" @click="toggleLike(card)">
                <v-icon size="18" :color="card.isLiked ? '#FF2D55' : '#1d1d1f'">
                  {{ card.isLiked ? 'mdi-heart' : 'mdi-heart-outline' }}
                </v-icon>
                <span class="like-count">{{ formatLikeCount(card.likes) }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 动态内容区域 -->
      <div class="content-sections">
        <div
          v-for="(section, key) in contentData"
          :key="key"
          class="dynamic-content"
          :class="{ active: activeMenu === key }"
        >
          <div class="content-section-card">
            <h3>{{ section.title }}</h3>
            <div class="section-body" v-html="section.content"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'
import { menuItems, menuCardsData, contentData } from '@/data/career-choice'
import type { CardItem } from '@/types'

const appStore = useAppStore()
const activeMenu = ref('freshman')

function handleMenuClick(key: string) {
  activeMenu.value = key
}

function getMenuLabel(key: string): string {
  const item = menuItems.find(item => item.key === key)
  return item ? item.label : ''
}

function formatLikeCount(count: number): string {
  return count >= 1000 ? (count / 1000).toFixed(1) + 'k' : count.toString()
}

function toggleLike(card: CardItem) {
  card.isLiked = !card.isLiked
  card.likes += card.isLiked ? 1 : -1
}

onMounted(() => {
  appStore.setPageTitle('择业')
})
</script>

<style scoped lang="scss">
.career-choice-view {
  min-height: 100vh;
  background: #f5f5f7;
  padding-bottom: 20px;
}

/* 菜单栏 */
.menu-container {
  padding: 15px 20px;
  background-color: white;
  overflow-x: auto;
  white-space: nowrap;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  scrollbar-width: none;
}

.menu-container::-webkit-scrollbar { display: none; }

.menu { display: flex; gap: 12px; }

.menu-item {
  padding: 10px 16px;
  background-color: #f5f5f7;
  border-radius: 20px;
  font-size: 15px;
  color: #6e6e73;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  white-space: nowrap;

  &.active { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; }
  &:hover { background-color: #e5e5ea; }
  &.active:hover { background: linear-gradient(135deg, #2563eb, #1e40af); }
}

/* 主要内容区域 */
.content { padding: 20px; }

.menu-cards-section { display: none; }
.menu-cards-section.active { display: block; animation: fadeIn 0.3s ease; }

.section-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1d1d1f;
}

/* 横向卡片容器 */
.cards-container {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 15px;
  margin-bottom: 30px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.cards-container::-webkit-scrollbar { display: none; }

/* 卡片样式 */
.card {
  flex: 0 0 85%;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  scroll-snap-align: start;
  transition: transform 0.3s ease;

  &:hover { transform: translateY(-5px); }
}

.card-header { padding: 25px 25px 15px; }

.card-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 5px;
  color: #1d1d1f;
}

.card-subtitle { font-size: 15px; color: #6e6e73; }

.card-content {
  padding: 0 25px 15px;
  color: #6e6e73;
  line-height: 1.6;
  font-size: 15px;
}

.card-body {
  padding: 0 25px 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info { display: flex; align-items: center; gap: 12px; }

.avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background-color: #e5e5ea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.user-details { display: flex; flex-direction: column; }
.username { font-weight: 600; font-size: 16px; color: #1d1d1f; }
.user-title { font-size: 14px; color: #6e6e73; }

.like-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #f5f5f7;
  border: none;
  padding: 10px 15px;
  border-radius: 20px;
  font-weight: 600;
  color: #1d1d1f;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover { background-color: #e5e5ea; }
  &.liked { color: #FF2D55; background-color: rgba(255, 45, 85, 0.1); }
  &.liked:hover { background-color: rgba(255, 45, 85, 0.2); }
}

.like-count { font-size: 14px; }

/* 动态内容区域 */
.dynamic-content { display: none; }
.dynamic-content.active { display: block; animation: fadeIn 0.3s ease; }

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.content-section-card {
  background-color: white;
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);

  h3 {
    font-size: 18px;
    margin-bottom: 15px;
    color: #1d1d1f;
    font-weight: 700;
  }
}

.section-body {
  color: #6e6e73;
  line-height: 1.6;
  font-size: 15px;

  p { margin-bottom: 15px; }
  strong { color: #1d1d1f; }
}

@media (max-width: 500px) {
  .card { flex: 0 0 90%; }
  .card-header { padding: 20px 20px 10px; }
  .card-body { padding: 0 20px 20px; }
}
</style>
