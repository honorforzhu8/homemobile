<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
        <Transition name="slide-up">
          <div v-if="modelValue" class="modal-content">
            <!-- 搜索框 -->
            <div class="search-header">
              <svg
                class="back-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                @click="closeModal"
              >
                <path d="M15 18l-6-6 6-6"/>
              </svg>
              <div class="search-box">
                <input
                  ref="searchInputRef"
                  v-model="searchKeyword"
                  type="text"
                  class="search-input"
                  placeholder="搜索用户标签或兴趣爱好"
                  @keyup.enter="handleSearch"
                />
              </div>
              <div class="search-btn" @click="handleSearch">搜索</div>
            </div>

            <!-- 热门搜索 -->
            <div class="search-section">
              <div class="section-title">🔥 热门搜索</div>
              <div class="hot-tags">
                <span
                  v-for="tag in hotTags"
                  :key="tag"
                  class="hot-tag"
                  @click="useHistory(tag)"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'search', keyword: string): void
}>()

const searchKeyword = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)

// 热门标签（按图片内容）
const hotTags = [
  '独生子女',
  '双休',
  '老师',
  '情绪稳定',
  '公务员',
  '家庭幸福',
  '喜欢旅行',
  '有爱心',
  '三观正',
  '真诚'
]

// 监听弹窗打开，自动聚焦搜索框
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    nextTick(() => {
      searchInputRef.value?.focus()
    })
  } else {
    searchKeyword.value = ''
  }
})

const closeModal = () => {
  emit('update:modelValue', false)
}

const useHistory = (keyword: string) => {
  searchKeyword.value = keyword
  handleSearch()
}

const handleSearch = () => {
  if (!searchKeyword.value.trim()) return
  emit('search', searchKeyword.value)
  closeModal()
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
}

.modal-content {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

/* 搜索头部 */
.search-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #2c3e50;
}

.back-icon {
  color: white;
  cursor: pointer;
  flex-shrink: 0;
}

.back-icon:active {
  opacity: 0.7;
}

.search-box {
  flex: 1;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 22px;
  padding: 10px 16px;
}

.search-input {
  width: 100%;
  background: none;
  border: none;
  outline: none;
  font-size: 14px;
  color: #333;
}

.search-input::placeholder {
  color: #999;
}

.search-btn {
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  padding: 8px 4px;
}

.search-btn:active {
  opacity: 0.7;
}

/* 搜索区块 */
.search-section {
  padding: 20px 20px 40px;
}

.section-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

/* 热门标签 */
.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hot-tag {
  padding: 10px 20px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.hot-tag:active {
  background: #f5f5f5;
  transform: scale(0.95);
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.25s ease;
}

.slide-up-enter-from {
  transform: translateY(100%);
}

.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
