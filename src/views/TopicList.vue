<template>
  <div class="topic-list-page">
    <!-- 顶部导航栏 -->
    <div class="app-bar">
      <div class="back-btn" @click="goBack">
        <v-icon icon="mdi-chevron-left" size="28" color="#333"></v-icon>
      </div>
      <div class="page-title">家园话题</div>
      <div class="placeholder"></div>
    </div>

    <!-- 近期热门 -->
    <div class="section">
      <div class="section-title">近期热门</div>
      <div class="hot-topics">
        <div 
          v-for="(topic, index) in hotTopics" 
          :key="topic.id" 
          class="hot-topic-item"
          @click="goToTopic(topic.id)"
        >
          <div class="rank-number" :class="{ top3: index < 3 }">{{ index + 1 }}</div>
          <div class="topic-content">
            <div class="topic-title">
              <span class="hash">#</span>
              {{ topic.title }}
              <span v-if="topic.tag" class="tag" :class="topic.tagType">{{ topic.tag }}</span>
            </div>
            <div class="topic-desc">{{ topic.description }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 更多话题 -->
    <div class="section">
      <div class="section-title">更多话题</div>
      <div class="more-topics">
        <div 
          v-for="topic in moreTopics" 
          :key="topic.id" 
          class="more-topic-item"
          @click="goToTopic(topic.id)"
        >
          <span class="hash">#</span>
          <span class="topic-name">{{ topic.title }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

// 近期热门话题
const hotTopics = [
  {
    id: 1,
    title: '成年人的恋爱须知',
    description: '成年人有哪些恋爱中的默认规则呢？',
    tag: 'HOT',
    tagType: 'hot',
  },
  {
    id: 2,
    title: '女生请回答',
    description: '女生视角的情感问答，真实分享你的想法和经历',
    tag: 'NEW',
    tagType: 'new',
  },
  {
    id: 3,
    title: '有趣的魂韵终...',
    description: '有趣的魂韵终会相遇，分享你的有趣瞬间',
  },
  {
    id: 4,
    title: '坏情绪回收站',
    description: '把坏情绪倒进来，轻装上阵重新出发',
  },
  {
    id: 5,
    title: '浅浅摆烂一下',
    description: '偶尔摆烂也是生活的一部分，分享一下你的摆烂日常',
  },
  {
    id: 6,
    title: '我们会在春天相遇',
    description: '拍下你遇见的春天，发一条春天的动态。在这里，分享春日里的小确幸',
  },
  {
    id: 7,
    title: '本周末出逃计划',
    description: '逃离打工人的日常！这周末你是宅家躺平、citywalk还是特种兵旅游',
  },
  {
    id: 8,
    title: '暧昧期就是最夯的',
    description: '有没有一些瞬间，明明很普通，却让你心里小鹿乱撞？',
  },
  {
    id: 9,
    title: '不是，这恋爱该轮到我了吧？',
    description: '年过完了，班也上了，这恋爱也该轮到我了吧！',
  },
]

// 更多话题
const moreTopics = [
  { id: 101, title: '今天起，用三观交朋友' },
  { id: 102, title: '我的相亲复盘' },
  { id: 103, title: '发点朋友圈没吃过的细糠' },
  { id: 104, title: '周末刷个存在感' },
  { id: 105, title: '谈恋爱一定要大大方方' },
  { id: 106, title: '路过人间，这张...' },
  { id: 107, title: '我认为好的感情...' },
  { id: 108, title: '人类丰容计划' },
  { id: 109, title: '我要对世界，重...' },
  { id: 110, title: '祝你所有烦恼都...' },
  { id: 111, title: '打工人的恋爱，...' },
  { id: 112, title: '2026我必脱单' },
  { id: 113, title: '人生AB面，主...' },
  { id: 114, title: '恋爱特质中的"...' },
  { id: 115, title: '我想要稳稳的幸福' },
  { id: 116, title: '小小生活，轻松...' },
  { id: 117, title: '没有不出去玩的...' },
  { id: 118, title: '困困困困困困困' },
  { id: 119, title: '记录吧就现在' },
  { id: 120, title: '当我过上不预设...' },
]

const goBack = () => {
  router.back()
}

const goToTopic = (topicId: number) => {
  router.push(`/topic/${topicId}`)
}
</script>

<style scoped lang="scss">
.topic-list-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

// 顶部导航栏
.app-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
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

.placeholder {
  width: 40px;
}

// 区块
.section {
  background: white;
  margin-bottom: 8px;
  padding: 16px;
}

.section-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 12px;
}

// 近期热门
.hot-topics {
  display: flex;
  flex-direction: column;
}

.hot-topic-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    opacity: 0.7;
  }
}

.rank-number {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #999;
  background: #f5f5f5;
  border-radius: 6px;
  flex-shrink: 0;

  &.top3 {
    background: #e8f5e9;
    color: #07c160;
  }
}

.topic-content {
  flex: 1;
  min-width: 0;
}

.topic-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.hash {
  color: #07c160;
  font-weight: 700;
}

.tag {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;

  &.new {
    background: #e8f5e9;
    color: #07c160;
  }

  &.hot {
    background: #fff3e0;
    color: #ff9800;
  }
}

.topic-desc {
  font-size: 13px;
  color: #999;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

// 更多话题
.more-topics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.more-topic-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 16px;
  background: #f8f8f8;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:active {
    background: #eee;
  }
}

.topic-name {
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
