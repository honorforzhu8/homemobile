<template>
  <div class="village-topics-section">
    <!-- 标题栏 -->
    <div class="topics-header">
      <div class="topics-title">
        <div class="title-icon">#</div>
        <span>家园话题</span>
      </div>
      <div class="view-all" @click="$emit('view-all')">
        <span>全部话题</span>
        <v-icon icon="mdi-chevron-right" size="18" color="#999"></v-icon>
      </div>
    </div>

    <!-- 横向滑动容器 -->
    <div class="topics-swiper" ref="topicsSwiper" @scroll="onTopicsScroll">
      <div class="topics-swiper-content">
        <!-- 每一页 -->
        <div v-for="(page, pageIndex) in topicPages" :key="pageIndex" class="topics-page">
          <!-- 热门话题卡片 -->
          <div class="hot-topic-card" @click="$emit('topic-click', page.hotTopic.id)">
            <img :src="page.hotTopic.image" class="hot-topic-image" alt="topic" />
            <div class="hot-topic-content">
              <div class="hot-topic-title">
                <span class="topic-hash">#</span>
                {{ page.hotTopic.title }}
              </div>
              <div class="hot-topic-desc">{{ page.hotTopic.description }}</div>
              <div class="hot-topic-stats">
                <div class="user-avatars">
                  <img 
                    v-for="(avatar, idx) in page.hotTopic.participants" 
                    :key="idx" 
                    :src="avatar" 
                    class="participant-avatar" 
                  />
                </div>
                <span class="view-count">{{ page.hotTopic.views }}浏览</span>
              </div>
            </div>
          </div>

          <!-- 话题网格 -->
          <div class="topic-grid">
            <div 
              v-for="topic in page.topics" 
              :key="topic.id" 
              class="topic-grid-item" 
              @click="$emit('topic-click', topic.id)"
            >
              <img :src="topic.image" class="grid-topic-image" alt="topic" />
              <div class="grid-topic-name">
                <span class="topic-hash-small">#</span>
                {{ topic.name }}
              </div>
              <v-icon icon="mdi-chevron-right" size="16" color="#ccc" class="grid-arrow"></v-icon>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分页指示器 -->
    <div class="topic-dots">
      <span 
        v-for="i in topicPages.length" 
        :key="i" 
        class="dot" 
        :class="{ active: currentTopicPage === i }"
      ></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { TopicPage } from '@/data/community'

defineProps<{
  topicPages: TopicPage[]
}>()

const emit = defineEmits<{
  'view-all': []
  'topic-click': [id: number]
}>()

const topicsSwiper = ref<HTMLElement | null>(null)
const currentTopicPage = ref(1)

const onTopicsScroll = (e: Event) => {
  const target = e.target as HTMLElement
  const scrollLeft = target.scrollLeft
  const pageWidth = target.offsetWidth
  currentTopicPage.value = Math.round(scrollLeft / pageWidth) + 1
}
</script>

<style scoped>
.village-topics-section {
  background: white;
  margin: 8px;
  padding: 16px;
  border-radius: 12px;
}

.topics-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.topics-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.title-icon {
  width: 24px;
  height: 24px;
  background: #07c160;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.view-all {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  color: #999;
  cursor: pointer;
}

/* 横向滑动容器 */
.topics-swiper {
  overflow-x: auto;
  scrollbar-width: none;
  margin: 0 -16px;
  padding: 0 16px;
}

.topics-swiper::-webkit-scrollbar {
  display: none;
}

.topics-swiper-content {
  display: flex;
  gap: 16px;
}

.topics-page {
  flex-shrink: 0;
  width: calc(100vw - 56px);
  min-width: 280px;
}

/* 热门话题卡片 */
.hot-topic-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #f8f8f8;
  border-radius: 12px;
  margin-bottom: 16px;
  cursor: pointer;
}

.hot-topic-image {
  width: 100px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.hot-topic-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hot-topic-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.topic-hash {
  color: #07c160;
  font-weight: 700;
}

.hot-topic-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.hot-topic-stats {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatars {
  display: flex;
  margin-left: 4px;
}

.participant-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid white;
  margin-left: -8px;
  object-fit: cover;
}

.participant-avatar:first-child {
  margin-left: 0;
}

.view-count {
  font-size: 12px;
  color: #999;
}

/* 话题网格 */
.topic-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.topic-grid-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: #f8f8f8;
  border-radius: 8px;
  cursor: pointer;
}

.grid-topic-image {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
}

.grid-topic-name {
  flex: 1;
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.topic-hash-small {
  color: #07c160;
  margin-right: 2px;
}

.grid-arrow {
  flex-shrink: 0;
}

/* 分页指示器 */
.topic-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 12px;
}

.dot {
  width: 6px;
  height: 6px;
  background: #ddd;
  border-radius: 50%;
  transition: background 0.2s;
}

.dot.active {
  background: #07c160;
}
</style>
