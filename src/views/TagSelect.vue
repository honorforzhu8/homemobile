<template>
  <div class="tag-select-view">
    <!-- 顶部导航栏 -->
    <v-app-bar elevation="0" color="white" height="56" class="app-bar">
      <template #prepend>
        <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      </template>
      <template #title>
        <span class="page-title">添加标签</span>
      </template>
      <template #append>
        <v-btn icon="mdi-magnify" variant="text" class="mr-2" />
        <v-btn
          color="success"
          variant="flat"
          rounded
          size="small"
          class="save-btn"
          @click="saveTags"
        >
          保存
        </v-btn>
      </template>
    </v-app-bar>

    <div class="main-content">
      <!-- 左侧分类导航 -->
      <div class="category-sidebar">
        <div
          v-for="category in categories"
          :key="category.key"
          class="category-item"
          :class="{ active: currentCategory === category.key }"
          @click="currentCategory = category.key"
        >
          {{ category.name }}
        </div>
      </div>

      <!-- 右侧标签内容区 -->
      <div class="tag-content">
        <div class="tag-grid">
          <div
            v-for="tag in currentTags"
            :key="tag.id"
            class="tag-item"
            :class="{ selected: isSelected(tag) }"
            @click="toggleTag(tag)"
          >
            <span class="tag-icon">{{ tag.icon }}</span>
            <span class="tag-name">{{ tag.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部已添加区域 -->
    <div class="selected-tags-area">
      <div class="selected-header">
        <span class="selected-title">已添加{{ selectedTags.length }}</span>
      </div>
      <div class="selected-list">
        <v-chip
          v-for="tag in selectedTags"
          :key="tag.id"
          closable
          size="small"
          class="selected-chip"
          @click:close="removeTag(tag)"
        >
          <template #prepend>
            <span class="chip-icon">{{ tag.icon }}</span>
          </template>
          {{ tag.name }}
        </v-chip>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Tag, categories, allTags } from '@/data/tags'

const router = useRouter()
const currentCategory = ref('recommend')

const selectedTags = ref<Tag[]>([
  { id: '83', name: '恋爱经验少', icon: '🐶', category: 'love' },
  { id: '84', name: '追求三观一致', icon: '🈴', category: 'love' },
  { id: '85', name: '追求魂韵共鸣', icon: '🔮', category: 'love' },
])

const currentTags = computed(() => {
  return allTags.filter(tag => tag.category === currentCategory.value)
})

const isSelected = (tag: Tag) => {
  return selectedTags.value.some(t => t.id === tag.id)
}

const toggleTag = (tag: Tag) => {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

const removeTag = (tag: Tag) => {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  }
}

const goBack = () => {
  router.back()
}

const saveTags = () => {
  // TODO: 保存标签到后端
  console.log('保存标签:', selectedTags.value)
  router.back()
}
</script>

<style scoped lang="scss">
.tag-select-view {
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.app-bar {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);

  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: #191919;
  }

  .save-btn {
    font-size: 14px;
    font-weight: 500;
    text-transform: none;
  }
}

.main-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

// 左侧分类导航
.category-sidebar {
  width: 76px;
  background: #fff;
  border-right: 1px solid #f0f0f0;
  overflow-y: auto;
  flex-shrink: 0;
  height: 100%;
  padding-top: 42px;

  .category-item {
    padding: 14px 6px;
    text-align: center;
    font-size: 13px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    border-left: 2px solid transparent;
    white-space: nowrap;

    &:active {
      background: #f5f5f5;
    }

    &.active {
      color: #07c160;
      background: #e8f5e9;
      border-left-color: #07c160;
      font-weight: 500;
    }
  }
}

// 右侧标签内容区
.tag-content {
  flex: 1;
  padding: 16px 12px;
  overflow-y: auto;
  background: #f5f5f5;
}

.tag-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.tag-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 6px;
  background: #fff;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  min-height: 90px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  &:active {
    transform: scale(0.96);
  }

  &.selected {
    border-color: #07c160;
    background: #fff;
    box-shadow: 0 2px 8px rgba(7, 193, 96, 0.15);
  }

  .tag-icon {
    font-size: 28px;
    margin-bottom: 8px;
    line-height: 1;
  }

  .tag-name {
    font-size: 13px;
    color: #333;
    text-align: center;
    line-height: 1.3;
    font-weight: 400;
  }
}

// 底部已添加区域
.selected-tags-area {
  background: #fff;
  border-top: 1px solid #e0e0e0;
  padding: 12px 16px;
  max-height: 120px;
}

.selected-header {
  margin-bottom: 8px;

  .selected-title {
    font-size: 14px;
    font-weight: 600;
    color: #191919;
  }
}

.selected-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  overflow-y: auto;
  max-height: 80px;
}

.selected-chip {
  .chip-icon {
    margin-right: 4px;
    font-size: 14px;
  }
}
</style>
