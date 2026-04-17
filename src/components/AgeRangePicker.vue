<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="picker-overlay" @click.self="onCancel">
        <Transition name="slide-up">
          <div v-if="modelValue" class="picker-content">
            <!-- 顶部标题栏 -->
            <div class="picker-header">
              <div class="cancel-btn" @click="onCancel">取消</div>
              <div class="picker-title">选择年龄</div>
              <div class="confirm-btn" @click="onConfirm">确定</div>
            </div>

            <!-- 年龄显示 -->
            <div class="age-display">
              <span class="age-label">年龄</span>
              <span class="age-value">{{ minAge }} - {{ maxAge }}</span>
            </div>

            <!-- 滑块区域 -->
            <div class="slider-container">
              <div class="slider-track">
                <div 
                  class="slider-fill" 
                  :style="{ left: minPercent + '%', right: (100 - maxPercent) + '%' }"
                ></div>
              </div>
              
              <!-- 最小值滑块 -->
              <div 
                class="slider-thumb" 
                :style="{ left: minPercent + '%' }"
                @touchstart="onTouchStart($event, 'min')"
                @mousedown="onMouseDown($event, 'min')"
              >
                <div class="thumb-inner"></div>
              </div>
              
              <!-- 最大值滑块 -->
              <div 
                class="slider-thumb" 
                :style="{ left: maxPercent + '%' }"
                @touchstart="onTouchStart($event, 'max')"
                @mousedown="onMouseDown($event, 'max')"
              >
                <div class="thumb-inner"></div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean
  minAge?: number
  maxAge?: number
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', minAge: number, maxAge: number): void
}>()

const MIN_AGE = 18
const MAX_AGE = 50

const minAge = ref(props.minAge ?? 22)
const maxAge = ref(props.maxAge ?? 27)

// 监听props变化
watch(() => props.minAge, (val) => {
  if (val !== undefined) minAge.value = val
})
watch(() => props.maxAge, (val) => {
  if (val !== undefined) maxAge.value = val
})

const minPercent = computed(() => {
  return ((minAge.value - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100
})

const maxPercent = computed(() => {
  return ((maxAge.value - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100
})

const onCancel = () => {
  emit('update:modelValue', false)
}

const onConfirm = () => {
  emit('confirm', minAge.value, maxAge.value)
  emit('update:modelValue', false)
}

// 拖动处理
const dragging = ref<'min' | 'max' | null>(null)

const updateValue = (clientX: number, type: 'min' | 'max') => {
  const slider = document.querySelector('.slider-track') as HTMLElement
  if (!slider) return
  
  const rect = slider.getBoundingClientRect()
  const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  const age = Math.round(MIN_AGE + percent * (MAX_AGE - MIN_AGE))
  
  if (type === 'min') {
    minAge.value = Math.min(age, maxAge.value - 1)
  } else {
    maxAge.value = Math.max(age, minAge.value + 1)
  }
}

const onTouchStart = (e: TouchEvent, type: 'min' | 'max') => {
  dragging.value = type
  
  const onTouchMove = (e: TouchEvent) => {
    if (dragging.value) {
      updateValue(e.touches[0].clientX, dragging.value)
    }
  }
  
  const onTouchEnd = () => {
    dragging.value = null
    document.removeEventListener('touchmove', onTouchMove)
    document.removeEventListener('touchend', onTouchEnd)
  }
  
  document.addEventListener('touchmove', onTouchMove, { passive: true })
  document.addEventListener('touchend', onTouchEnd)
}

const onMouseDown = (e: MouseEvent, type: 'min' | 'max') => {
  e.preventDefault()
  dragging.value = type
  
  const onMouseMove = (e: MouseEvent) => {
    if (dragging.value) {
      updateValue(e.clientX, dragging.value)
    }
  }
  
  const onMouseUp = () => {
    dragging.value = null
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  }
  
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}
</script>

<style scoped>
/* 遮罩层 */
.picker-overlay {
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
.picker-content {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 16px 20px 40px;
}

/* 顶部标题栏 */
.picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
}

.cancel-btn {
  font-size: 16px;
  color: #999;
  cursor: pointer;
  padding: 8px;
}

.picker-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.confirm-btn {
  font-size: 16px;
  color: #4CAF50;
  cursor: pointer;
  padding: 8px;
  font-weight: 500;
}

/* 年龄显示 */
.age-display {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  margin-bottom: 40px;
}

.age-label {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.age-value {
  font-size: 32px;
  font-weight: 700;
  color: #333;
}

/* 滑块区域 */
.slider-container {
  position: relative;
  height: 40px;
  padding: 0 20px;
  margin: 0 20px;
}

.slider-track {
  position: absolute;
  top: 50%;
  left: 20px;
  right: 20px;
  height: 3px;
  background: #e0e0e0;
  border-radius: 2px;
  transform: translateY(-50%);
}

.slider-fill {
  position: absolute;
  top: 0;
  height: 100%;
  background: #4CAF50;
  border-radius: 2px;
}

.slider-thumb {
  position: absolute;
  top: 50%;
  width: 28px;
  height: 28px;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 10;
}

.thumb-inner {
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  border: 2px solid #ddd;
}

.slider-thumb:active .thumb-inner {
  border-color: #4CAF50;
  transform: scale(1.1);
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
