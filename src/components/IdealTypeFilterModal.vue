<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
        <Transition name="slide-up">
          <div v-if="modelValue" class="modal-content">
            <!-- 顶部标题栏 -->
            <div class="modal-header">
              <div class="back-btn" @click="closeModal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </div>
              <div class="modal-title">选择理想型</div>
              <div class="placeholder"></div>
            </div>

            <!-- 筛选内容 -->
            <div class="filter-content">
              <!-- 基础筛选 -->
              <div class="filter-section">
                <div class="section-title">基础筛选</div>
                <div class="basic-filters">
                  <div class="basic-filter-btn" @click="showCitySelector = true">
                    <svg class="location-icon" width="16" height="16" viewBox="0 0 24 24" fill="#8b4557">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>{{ selectedLocation }}</span>
                    <svg class="arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </div>
                  <div class="basic-filter-btn" @click="selectAge">
                    <span>{{ ageRangeText }}</span>
                    <svg class="arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- 外在颜值 -->
              <div class="filter-section">
                <div class="section-title">
                  外在颜值
                </div>
                <div class="filter-tags">
                  <div
                    v-for="tag in basicTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 教育背景 -->
              <div class="filter-section">
                <div class="section-title">教育背景</div>
                <div class="filter-tags">
                  <div
                    v-for="tag in educationTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 经济实力 -->
              <div class="filter-section">
                <div class="section-title">经济实力</div>
                <div class="filter-tags">
                  <div
                    v-for="tag in economicTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 家庭背景 -->
              <div class="filter-section">
                <div class="section-title">家庭背景</div>
                <div class="filter-tags">
                  <div
                    v-for="tag in familyTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 兴趣爱好 -->
              <div class="filter-section">
                <div class="section-title">兴趣爱好</div>
                <div class="filter-tags">
                  <div
                    v-for="tag in hobbyTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 感情与经历 -->
              <div class="filter-section">
                <div class="section-title">感情与经历</div>
                <div class="filter-tags">
                  <div
                    v-for="tag in experienceTags"
                    :key="tag"
                    class="filter-tag"
                    :class="{ active: selectedTags.includes(tag) }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </div>
                </div>
              </div>

              <!-- 底部按钮 - 随内容滚动 -->
              <div class="submit-section">
                <button class="confirm-btn" @click="confirmSelection">
                  选好了
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- 年龄选择器 -->
    <AgeRangePicker
      v-model="showAgePicker"
      :min-age="selectedMinAge"
      :max-age="selectedMaxAge"
      @confirm="onAgeConfirm"
    />
    
    <!-- 城市选择器 -->
    <CitySelector
      v-model="showCitySelector"
      :default-city="selectedLocation"
      @confirm="handleCityConfirm"
    />
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AgeRangePicker from './AgeRangePicker.vue'
import CitySelector from './CitySelector.vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', tags: string[], location: string, ageRange: string): void
}>()

// 基础筛选
const selectedLocation = ref('广州')
const selectedMinAge = ref(22)
const selectedMaxAge = ref(27)

const showAgePicker = ref(false)
const showCitySelector = ref(false)

const handleCityConfirm = (data: { province: string; city: string }) => {
  selectedLocation.value = data.city
  showCitySelector.value = false
}

const selectAge = () => {
  showAgePicker.value = true
}

const onAgeConfirm = (minAge: number, maxAge: number) => {
  selectedMinAge.value = minAge
  selectedMaxAge.value = maxAge
}

const ageRangeText = computed(() => {
  return `${selectedMinAge.value}岁-${selectedMaxAge.value}岁`
})

// 标签数据
const basicTags = ['高颜值', '身高165+']

const educationTags = ['985/211', '硕博学历', '留学海归', '校友']

const economicTags = ['收入可观', '已购房', '已购车']

const familyTags = ['独生子女', '体制内家庭', '本地人']

const hobbyTags = ['有运动习惯', '喜欢小动物', '喜欢美食', '喜欢旅行', '兴趣相似']

const experienceTags = ['新加入嘉宾', '感情观相合', '想2年内结婚']

// 选中的标签
const selectedTags = ref<string[]>([])

// 选中的数量
const selectedCount = computed(() => selectedTags.value.length)

const closeModal = () => {
  emit('update:modelValue', false)
}

const toggleTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

const resetTags = () => {
  selectedTags.value = []
}

const confirmSelection = () => {
  emit('confirm', selectedTags.value, selectedLocation.value, ageRangeText.value)
  closeModal()
}
</script>

<style scoped>
/* 遮罩层 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

/* 弹窗内容 */
.modal-content {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 顶部标题栏 */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  flex-shrink: 0;
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.placeholder {
  width: 40px;
}

/* 筛选内容 */
.filter-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.filter-section {
  margin-bottom: 24px;
}

.filter-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 12px;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 8px;
}

.hot-tag {
  background: linear-gradient(135deg, #ffb74d 0%, #ff9800 100%);
  color: white;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
}

/* 基础筛选 */
.basic-filters {
  display: flex;
  gap: 12px;
}

.basic-filter-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 16px;
  border: 1.5px solid #8b4557;
  border-radius: 28px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  background: white;
}

.basic-filter-btn:active {
  background: #faf5f5;
}

.location-icon {
  flex-shrink: 0;
}

.arrow-icon {
  color: #999;
  flex-shrink: 0;
}

.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-tag {
  padding: 12px 24px;
  background: #f5f7fa;
  border-radius: 24px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.filter-tag:active {
  transform: scale(0.95);
}

.filter-tag.active {
  background: #fff;
  border-color: #ff6b9d;
  color: #ff6b9d;
}

/* 提交按钮区域 - 随内容滚动 */
.submit-section {
  padding: 20px 0 80px;
}

.confirm-btn {
  width: 100%;
  padding: 16px 24px;
  background: #ffd9c9;
  color: #8b4557;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  transition: all 0.2s;
}

.confirm-btn:active {
  opacity: 0.9;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
