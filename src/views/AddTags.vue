<template>
  <div class="add-tags-page">
    <!-- 顶部导航栏 -->
    <v-app-bar color="white" elevation="0" class="app-bar">
      <v-btn icon="mdi-chevron-left" variant="text" @click="goBack"></v-btn>
      <v-app-bar-title class="text-center">添加标签</v-app-bar-title>
      <div class="d-flex align-center">
        <v-btn icon="mdi-magnify" variant="text"></v-btn>
        <v-btn
          color="#4CAF50"
          variant="flat"
          rounded
          size="small"
          class="save-btn"
          @click="saveTags"
        >
          保存
        </v-btn>
      </div>
    </v-app-bar>

    <div class="content-container">
      <!-- 左侧分类导航 -->
      <div class="category-sidebar">
        <div
          v-for="category in categories"
          :key="category.id"
          class="category-item"
          :class="{ active: currentCategory === category.id }"
          @click="selectCategory(category.id)"
        >
          {{ category.name }}
        </div>
      </div>

      <!-- 右侧标签内容区 -->
      <div class="tags-content" ref="tagsContainer">
        <div
          v-for="category in categories"
          :key="category.id"
          :id="`category-${category.id}`"
          class="category-section"
        >
          <div class="tags-grid">
            <div
              v-for="tag in category.tags"
              :key="tag.id"
              class="tag-card"
              :class="{ selected: isSelected(tag) }"
              @click="toggleTag(tag)"
            >
              <div class="tag-icon">{{ tag.icon }}</div>
              <div class="tag-name">{{ tag.name }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部已选标签区域 -->
    <div class="selected-tags-area">
      <div class="selected-title">已添加{{ selectedTags.length }}</div>
      <div class="selected-list">
        <v-chip
          v-for="tag in selectedTags"
          :key="tag.id"
          closable
          class="selected-chip"
          @click:close="removeTag(tag)"
        >
          <span class="chip-icon">{{ tag.icon }}</span>
          {{ tag.name }}
        </v-chip>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'

interface Tag {
  id: string
  name: string
  icon: string
  categoryId: string
}

interface Category {
  id: string
  name: string
  tags: Tag[]
}

const router = useRouter()
const tagsContainer = ref<HTMLElement | null>(null)
const currentCategory = ref('recommend')

// 分类数据
const categories = ref<Category[]>([
  {
    id: 'recommend',
    name: '推荐',
    tags: [
      { id: 'r1', name: '极简主义', icon: '💧', categoryId: 'recommend' },
      { id: 'r2', name: '间歇性高冷', icon: '🟦', categoryId: 'recommend' },
      { id: 'r3', name: '温暖阳光', icon: '🌞', categoryId: 'recommend' },
      { id: 'r4', name: '喜欢见面聊天', icon: '💬', categoryId: 'recommend' },
      { id: 'r5', name: '情绪稳定', icon: '😄', categoryId: 'recommend' },
      { id: 'r6', name: '微社恐', icon: '👀', categoryId: 'recommend' },
      { id: 'r7', name: '直接坦率', icon: '💛', categoryId: 'recommend' },
      { id: 'r8', name: '吵架主动沟通', icon: '💬', categoryId: 'recommend' },
      { id: 'r9', name: '比较随性', icon: '☁️', categoryId: 'recommend' },
    ]
  },
  {
    id: 'media',
    name: '书/影/音',
    tags: [
      { id: 'm1', name: '老歌单曲循环', icon: '📻', categoryId: 'media' },
      { id: 'm2', name: '流行音乐', icon: '🎼', categoryId: 'media' },
      { id: 'm3', name: '韩剧忠粉', icon: '📺', categoryId: 'media' },
      { id: 'm4', name: '会点乐器', icon: '🥁', categoryId: 'media' },
      { id: 'm5', name: '喜欢看live', icon: '🎸', categoryId: 'media' },
      { id: 'm6', name: '电影迷', icon: '🎥', categoryId: 'media' },
      { id: 'm7', name: '写过歌', icon: '🎸', categoryId: 'media' },
      { id: 'm8', name: '英美剧迷', icon: '🎩', categoryId: 'media' },
      { id: 'm9', name: '喜欢摄影', icon: '📷', categoryId: 'media' },
      { id: 'm10', name: '话剧院常客', icon: '🎭', categoryId: 'media' },
      { id: 'm11', name: '会弹钢琴', icon: '🎹', categoryId: 'media' },
      { id: 'm12', name: '粤语歌', icon: '🎼', categoryId: 'media' },
      { id: 'm13', name: '漫威', icon: '📺', categoryId: 'media' },
      { id: 'm14', name: '会画画', icon: '🎗️', categoryId: 'media' },
      { id: 'm15', name: '欧美音乐', icon: '🎷', categoryId: 'media' },
      { id: 'm16', name: '爱听音乐', icon: '🎧', categoryId: 'media' },
      { id: 'm17', name: '喜欢追剧', icon: '📺', categoryId: 'media' },
      { id: 'm18', name: '中华小曲库', icon: '🎼', categoryId: 'media' },
    ]
  },
  {
    id: 'game',
    name: '游戏',
    tags: [
      { id: 'g1', name: '电子竞技', icon: '👾', categoryId: 'game' },
      { id: 'g2', name: '主机游戏', icon: '🎮', categoryId: 'game' },
      { id: 'g3', name: '手办收藏家', icon: '🧸', categoryId: 'game' },
      { id: 'g4', name: 'lol玩家', icon: '🎮', categoryId: 'game' },
      { id: 'g5', name: '乐高爱好者', icon: '🧩', categoryId: 'game' },
      { id: 'g6', name: '爱打游戏', icon: '🎮', categoryId: 'game' },
      { id: 'g7', name: 'steam玩家', icon: '🎮', categoryId: 'game' },
      { id: 'g8', name: '手游玩家', icon: '🎮', categoryId: 'game' },
      { id: 'g9', name: '剧本杀', icon: '🕵️', categoryId: 'game' },
      { id: 'g10', name: '密室逃脱', icon: '👻', categoryId: 'game' },
      { id: 'g11', name: '狼人杀', icon: '🐺', categoryId: 'game' },
    ]
  },
  {
    id: 'experience',
    name: '经历',
    tags: [
      { id: 'e1', name: '重视家庭', icon: '👨‍👩‍👧', categoryId: 'experience' },
      { id: 'e2', name: '做过志愿者', icon: '🎗️', categoryId: 'experience' },
      { id: 'e3', name: '考公人', icon: '📖', categoryId: 'experience' },
      { id: 'e4', name: '曾经是学霸', icon: '🏅', categoryId: 'experience' },
      { id: 'e5', name: '外企', icon: '🏢', categoryId: 'experience' },
      { id: 'e6', name: '国外生活多年', icon: '🌏', categoryId: 'experience' },
      { id: 'e7', name: '有房有车', icon: '💑', categoryId: 'experience' },
      { id: 'e8', name: '创过业', icon: '🎯', categoryId: 'experience' },
      { id: 'e9', name: '朝九晚五', icon: '☀️', categoryId: 'experience' },
      { id: 'e10', name: '体制内工作', icon: '🏛️', categoryId: 'experience' },
      { id: 'e11', name: '有购房能力', icon: '🏠', categoryId: 'experience' },
      { id: 'e12', name: '互联网民工', icon: '💻', categoryId: 'experience' },
      { id: 'e13', name: '自媒体博主', icon: '🆒', categoryId: 'experience' },
      { id: 'e14', name: '拿过奖学金', icon: '💰', categoryId: 'experience' },
      { id: 'e15', name: '四大打工人', icon: '🏦', categoryId: 'experience' },
      { id: 'e16', name: '已购车', icon: '🚗', categoryId: 'experience' },
      { id: 'e17', name: '努力搞钱中', icon: '🐱', categoryId: 'experience' },
      { id: 'e18', name: '体制内家庭', icon: '🏢', categoryId: 'experience' },
    ]
  },
  {
    id: 'personality',
    name: '个性',
    tags: [
      { id: 'p1', name: '好奇心旺盛', icon: '🐈‍⬛', categoryId: 'personality' },
      { id: 'p2', name: '分享欲爆棚', icon: '💬', categoryId: 'personality' },
      { id: 'p3', name: '有上进心', icon: '⬆️', categoryId: 'personality' },
      { id: 'p4', name: '理性', icon: '⚖️', categoryId: 'personality' },
      { id: 'p5', name: '爱笑', icon: '😄', categoryId: 'personality' },
      { id: 'p6', name: '有责任心', icon: '⭐', categoryId: 'personality' },
      { id: 'p7', name: '心思细腻', icon: '🔬', categoryId: 'personality' },
      { id: 'p8', name: '比较佛系', icon: '☁️', categoryId: 'personality' },
      { id: 'p9', name: '有幽默感', icon: '😄', categoryId: 'personality' },
    ]
  },
  {
    id: 'pet',
    name: '宠物',
    tags: [
      { id: 'pet1', name: '铲屎官', icon: '🐱', categoryId: 'pet' },
      { id: 'pet2', name: '爱狗人士', icon: '🐶', categoryId: 'pet' },
      { id: 'pet3', name: '宠物达人', icon: '🦜', categoryId: 'pet' },
    ]
  },
  {
    id: 'food',
    name: '美食',
    tags: [
      { id: 'f1', name: '吃货', icon: '🍔', categoryId: 'food' },
      { id: 'f2', name: '爱做饭', icon: '👨‍🍳', categoryId: 'food' },
      { id: 'f3', name: '火锅爱好者', icon: '🍲', categoryId: 'food' },
      { id: 'f4', name: '奶茶控', icon: '🧋', categoryId: 'food' },
      { id: 'f5', name: '咖啡星人', icon: '☕', categoryId: 'food' },
      { id: 'f6', name: '甜品控', icon: '🍰', categoryId: 'food' },
      { id: 'f7', name: '热爱一切美食', icon: '🍳', categoryId: 'food' },
      { id: 'f8', name: '我爱火锅', icon: '🌶️', categoryId: 'food' },
      { id: 'f9', name: '会照顾人', icon: '🥛', categoryId: 'food' },
    ]
  },
  {
    id: 'travel',
    name: '旅行',
    tags: [
      { id: 't1', name: '旅行达人', icon: '✈️', categoryId: 'travel' },
      { id: 't2', name: '户外爱好者', icon: '🏕️', categoryId: 'travel' },
      { id: 't3', name: '摄影爱好者', icon: '📸', categoryId: 'travel' },
      { id: 't4', name: '羽毛球', icon: '🏸', categoryId: 'travel' },
      { id: 't5', name: '户外运动', icon: '🥾', categoryId: 'travel' },
      { id: 't6', name: '喜欢旅行', icon: '🌎', categoryId: 'travel' },
      { id: 't7', name: '徒步', icon: '🚶', categoryId: 'travel' },
      { id: 't8', name: '有留学经历', icon: '🏫', categoryId: 'travel' },
      { id: 't9', name: '喜欢开车兜风', icon: '🚗', categoryId: 'travel' },
    ]
  },
  {
    id: 'love',
    name: '恋爱',
    tags: [
      { id: 'l1', name: '恋爱经验少', icon: '👶', categoryId: 'love' },
      { id: 'l2', name: '追求三观一致', icon: '🈴', categoryId: 'love' },
      { id: 'l3', name: '专一', icon: '🔮', categoryId: 'love' },
      { id: 'l4', name: '不冷战', icon: '💑', categoryId: 'love' },
      { id: 'l5', name: '已购房', icon: '🏠', categoryId: 'love' },
      { id: 'l6', name: '已购车', icon: '🚗', categoryId: 'love' },
      { id: 'l7', name: '有房有车', icon: '💑', categoryId: 'love' },
      { id: 'l8', name: '有健身习惯', icon: '🏋️', categoryId: 'love' },
    ]
  },
  {
    id: 'sport',
    name: '运动',
    tags: [
      { id: 's1', name: '健身爱好者', icon: '💪', categoryId: 'sport' },
      { id: 's2', name: '跑步', icon: '🏃', categoryId: 'sport' },
      { id: 's3', name: '游泳', icon: '🏊', categoryId: 'sport' },
      { id: 's4', name: '瑜伽', icon: '🧘', categoryId: 'sport' },
      { id: 's5', name: '球类运动', icon: '⚽', categoryId: 'sport' },
      { id: 's6', name: '性格安静', icon: '🌙', categoryId: 'sport' },
    ]
  }
])

// 已选标签
const selectedTags = ref<Tag[]>([
  { id: 'l1', name: '恋爱经验少', icon: '👶', categoryId: 'love' },
  { id: 'l2', name: '追求三观一致', icon: '🈴', categoryId: 'love' },
  { id: 'l3', name: '专一', icon: '🔮', categoryId: 'love' }
])

// 判断是否已选中
const isSelected = (tag: Tag) => {
  return selectedTags.value.some(t => t.id === tag.id)
}

// 切换标签选中状态
const toggleTag = (tag: Tag) => {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

// 移除已选标签
const removeTag = (tag: Tag) => {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  }
}

// 选择分类并滚动到对应位置
const selectCategory = async (categoryId: string) => {
  currentCategory.value = categoryId
  await nextTick()
  const element = document.getElementById(`category-${categoryId}`)
  if (element && tagsContainer.value) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 保存标签
const saveTags = () => {
  // TODO: 调用API保存标签
  console.log('保存的标签:', selectedTags.value)
  router.back()
}
</script>

<style scoped lang="scss">
.add-tags-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.app-bar {
  :deep(.v-app-bar-title) {
    font-size: 18px;
    font-weight: 500;
  }
}

.save-btn {
  margin-left: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white !important;
  background-color: #4CAF50 !important;
}

.content-container {
  flex: 1;
  display: flex;
  overflow: hidden;
  margin-top: 56px;
  margin-bottom: 120px;
}

.category-sidebar {
  width: 80px;
  background: #f8f8f8;
  overflow-y: auto;
  flex-shrink: 0;

  .category-item {
    padding: 16px 8px;
    text-align: center;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    border-left: 3px solid transparent;

    &.active {
      color: #4CAF50;
      background: #fff;
      border-left-color: #4CAF50;
      font-weight: 500;
    }

    &:active {
      background: #e8f5e9;
    }
  }
}

.tags-content {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  background: #fff;
}

.category-section {
  margin-bottom: 16px;
}

.tags-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.tag-card {
  background: #f8f8f8;
  border-radius: 8px;
  padding: 16px 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;

  .tag-icon {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .tag-name {
    font-size: 13px;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &:active {
    background: #e8f5e9;
  }

  &.selected {
    border-color: #4CAF50;
    background: #f1f8e9;
  }
}

.selected-tags-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  padding: 12px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  z-index: 100;

  .selected-title {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin-bottom: 12px;
  }

  .selected-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    max-height: 80px;
    overflow-y: auto;
  }

  .selected-chip {
    background: #f0f0f0 !important;
    color: #333 !important;
    font-size: 13px;

    .chip-icon {
      margin-right: 4px;
    }

    :deep(.v-chip__close) {
      color: #999;
      font-size: 14px;
    }
  }
}
</style>
