<template>
  <Transition name="fade">
    <div v-if="visible" class="note-modal-overlay" @click="onClose">
      <Transition name="zoom">
        <div v-if="visible" class="note-modal" @click.stop>
          <!-- 关闭按钮 -->
          <button class="close-btn" @click="onClose">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          <!-- 动态标题 -->
          <div class="note-header">
            <div class="note-icon">
              <svg width="52" height="24" viewBox="0 0 52 24" fill="none">
                <rect x="0" y="0" width="52" height="24" rx="12" fill="#7c6bff"/>
                <text x="26" y="16" text-anchor="middle" fill="white" font-size="12" font-weight="600">悄悄话</text>
              </svg>
            </div>
            <span class="slide-counter" v-if="cards.length > 1">{{ currentIndex + 1 }}/{{ cards.length }}</span>
          </div>

          <!-- 副标题 -->
          <p class="note-subtitle">
            私信对方并首页置顶，让ta马上看到你
            <span class="help-icon">?</span>
          </p>

          <!-- 卡片横向滑动区域 -->
          <div class="card-swiper-wrapper" v-if="cards.length">
            <!-- 左箭头 -->
            <button
              class="arrow-btn arrow-left"
              :class="{ disabled: currentIndex === 0 }"
              :disabled="currentIndex === 0"
              @click="slideToPrev"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>

            <!-- 滑动容器 -->
            <div
              class="card-swiper-track"
              ref="swiperTrackRef"
              @mousedown="onDragStart"
              @mousemove="onDragMove"
              @mouseup="onDragEnd"
              @mouseleave="onDragEnd"
              @touchstart.passive="onTouchStart"
              @touchmove.passive="onTouchMove"
              @touchend="onDragEnd"
            >
              <div
                class="card-swiper-inner"
                :class="{ dragging: isDragging }"
                :style="{ transform: `translateX(${swiperOffset}px)` }"
              >
                <div
                  v-for="(c, i) in cards"
                  :key="i"
                  class="card-slide"
                >
                  <!-- 空内容提示 -->
                  <div v-if="isCardEmpty(c)" class="empty-hint">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <path d="M8 12h8M12 8v8"/>
                    </svg>
                    <p>暂无内容</p>
                  </div>

                  <!-- 照片卡片 -->
                  <template v-else-if="c.type === 'photo' && c.url">
                    <img :src="c.url" class="card-image" />
                  </template>

                  <!-- Q&A 卡片 -->
                  <div v-else-if="c.type === 'qa'" class="card-qa-content">
                    <div class="card-qa-question">{{ c.title }}</div>
                    <div class="card-qa-answer">{{ c.subtitle }}</div>
                  </div>

                  <!-- MBTI 卡片 -->
                  <div v-else-if="c.type === 'mbti'" class="card-mbti-content">
                    <div class="card-mbti-bubbles">
                      <div class="mbti-bubble mbti-bubble-pink"></div>
                      <div class="mbti-bubble mbti-bubble-blue"></div>
                      <div class="mbti-bubble mbti-bubble-yellow"></div>
                      <div class="mbti-bubble mbti-bubble-green"></div>
                      <div class="card-mbti-center">
                        <div class="card-mbti-label">MBTI类型</div>
                        <div class="card-mbti-result">{{ c.title }} {{ c.subtitle }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 右箭头 -->
            <button
              class="arrow-btn arrow-right"
              :class="{ disabled: currentIndex === cards.length - 1 }"
              :disabled="currentIndex === cards.length - 1"
              @click="slideToNext"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </div>

          <!-- 滑动指示器 -->
          <div class="slide-indicators" v-if="cards.length > 1">
            <div
              v-for="(_, i) in cards"
              :key="i"
              class="indicator-dot"
              :class="{ active: i === currentIndex }"
              @click="slideTo(i)"
            ></div>
          </div>

          <!-- 消息输入框 -->
          <div class="message-input-wrapper">
            <textarea
              v-model="messageContent"
              class="message-textarea"
              :placeholder="placeholder"
              :maxlength="maxLength"
              rows="3"
            />
            <div class="input-actions-row">
              <span class="char-count">{{ messageContent.length }}/{{ maxLength }}</span>
            </div>
          </div>

          <!-- 底部按钮区域 -->
          <div class="action-buttons">
            <button class="cancel-btn" @click="onClose">先不送了</button>
            <button
              class="send-btn"
              :disabled="!messageContent.trim()"
              @click="onSend"
            >
              发送
              <span class="coin-icon">🪙</span>
              <span class="coin-count">100</span>
            </button>
          </div>

          <!-- VIP 提示 -->
          <div class="vip-tip" @click="onVipClick">
            <span class="vip-badge">VIP</span>
            <span class="vip-text">开通会员，每天免费送1个悄悄话</span>
            <svg class="vip-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

interface CardItem {
  type: 'photo' | 'qa' | 'mbti'
  url?: string
  title?: string
  subtitle?: string
}

interface Props {
  visible: boolean
  cards?: CardItem[]
  initialIndex?: number
  maxLength?: number
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  cards: () => [],
  initialIndex: 0,
  maxLength: 60,
  placeholder: '看了你的照片，感觉你是个很有趣的人，交个朋友吧！'
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  'send': [content: string, cardIndex: number]
  'vip': []
  'openVipModal': []
}>()

const messageContent = ref('')
const currentIndex = ref(0)
const swiperOffset = ref(0)
const swiperTrackRef = ref<HTMLElement | null>(null)

// ========== 滑动状态 ==========
const isDragging = ref(false)
let dragStartX = 0
let dragCurrentX = 0
let dragStartTime = 0

// ========== 当前卡片 ==========
const currentCard = computed(() => props.cards[currentIndex.value] || null)

// ========== 判断卡片是否有内容 ==========
const isCardEmpty = (c: CardItem): boolean => {
  switch (c.type) {
    case 'photo': return !c.url
    case 'qa': return !(c.title || c.subtitle)
    case 'mbti': return !(c.title || c.subtitle)
    default: return true
  }
}

// ========== 滑动计算 ==========
const getSlideWidth = (): number => {
  if (swiperTrackRef.value) {
    return swiperTrackRef.value.clientWidth
  }
  return 300
}

const snapToIndex = (index: number, animate = true) => {
  const slideWidth = getSlideWidth()
  currentIndex.value = index
  swiperOffset.value = -index * slideWidth
  if (!animate) {
    // 立即跳转，不触发 CSS transition
    const inner = swiperTrackRef.value?.querySelector('.card-swiper-inner') as HTMLElement
    if (inner) {
      inner.style.transition = 'none'
      inner.offsetHeight // force reflow
      inner.style.transition = ''
    }
  }
}

// ========== 拖拽事件 ==========
const onDragStart = (e: MouseEvent) => {
  if (props.cards.length <= 1) return
  isDragging.value = true
  dragStartX = e.clientX
  dragCurrentX = e.clientX
  dragStartTime = Date.now()
}

const onTouchStart = (e: TouchEvent) => {
  if (props.cards.length <= 1) return
  isDragging.value = true
  dragStartX = e.touches[0].clientX
  dragCurrentX = e.touches[0].clientX
  dragStartTime = Date.now()
}

const onDragMove = (e: MouseEvent) => {
  if (!isDragging.value || props.cards.length <= 1) return
  dragCurrentX = e.clientX
  const diff = dragCurrentX - dragStartX
  const baseOffset = -currentIndex.value * getSlideWidth()
  swiperOffset.value = baseOffset + diff
}

const onTouchMove = (e: TouchEvent) => {
  if (!isDragging.value || props.cards.length <= 1) return
  dragCurrentX = e.touches[0].clientX
  const diff = dragCurrentX - dragStartX
  const baseOffset = -currentIndex.value * getSlideWidth()
  swiperOffset.value = baseOffset + diff
}

const onDragEnd = () => {
  if (!isDragging.value) return
  isDragging.value = false
  const diff = dragCurrentX - dragStartX
  const elapsed = Date.now() - dragStartTime
  const velocity = Math.abs(diff) / (elapsed || 1)
  const slideWidth = getSlideWidth()
  const threshold = velocity > 0.3 ? slideWidth * 0.1 : slideWidth / 3

  let newIndex = currentIndex.value
  if (diff < -threshold && currentIndex.value < props.cards.length - 1) {
    newIndex++
  } else if (diff > threshold && currentIndex.value > 0) {
    newIndex--
  }
  snapToIndex(newIndex)
}

// ========== 箭头按钮 ==========
const slideToPrev = () => {
  if (currentIndex.value > 0) {
    snapToIndex(currentIndex.value - 1)
  }
}

const slideToNext = () => {
  if (currentIndex.value < props.cards.length - 1) {
    snapToIndex(currentIndex.value + 1)
  }
}

// ========== 指示器点击 ==========
const slideTo = (index: number) => {
  snapToIndex(index)
}

// ========== 关闭弹窗 ==========
const onClose = () => {
  emit('update:visible', false)
}

// ========== 发送消息 ==========
const onSend = () => {
  if (!messageContent.value.trim()) return
  emit('send', messageContent.value.trim(), currentIndex.value)
}

// ========== VIP点击 ==========
const onVipClick = () => {
  emit('openVipModal')
}

// ========== Esc 键关闭 ==========
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.visible) {
    onClose()
  }
}

// ========== 监听弹窗打开/关闭 ==========
watch(() => props.visible, (val) => {
  if (val) {
    messageContent.value = ''
    // 弹窗打开时跳转到初始索引
    const idx = Math.min(props.initialIndex, props.cards.length - 1)
    currentIndex.value = Math.max(0, idx)
    // 延迟一帧确保 DOM 渲染完成后再计算宽度
    requestAnimationFrame(() => {
      snapToIndex(currentIndex.value, false)
    })
  }
})

// ========== 监听窗口大小变化 ==========
const onResize = () => {
  snapToIndex(currentIndex.value, false)
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
/* 遮罩层 */
.note-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

/* 弹窗容器 */
.note-modal {
  background: #f5f5f5;
  border-radius: 20px;
  width: calc(100% - 40px);
  max-width: 420px;
  max-height: 85vh;
  padding: 20px;
  position: relative;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 16px;
  left: 16px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  border-radius: 50%;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

.close-btn:active {
  background: rgba(0, 0, 0, 0.1);
}

/* 标题区域 */
.note-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
  position: relative;
}

.note-icon {
  width: 24px;
  height: 24px;
}

.slide-counter {
  position: absolute;
  right: 0;
  font-size: 13px;
  color: #999;
  font-weight: 400;
}

/* 副标题 */
.note-subtitle {
  font-size: 13px;
  color: #999;
  text-align: center;
  margin: 0 0 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.help-icon {
  width: 14px;
  height: 14px;
  border: 1px solid #ccc;
  border-radius: 50%;
  font-size: 10px;
  color: #999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ========== 卡片横向滑动区域 ========== */
.card-swiper-wrapper {
  position: relative;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
}

.card-swiper-track {
  flex: 1;
  overflow: hidden;
  border-radius: 16px;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  background: white;
}

.card-swiper-track:active {
  cursor: grabbing;
}

.card-swiper-inner {
  display: flex;
  height: auto;
  min-height: 120px;
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}

.card-swiper-inner.dragging {
  transition: none;
}

.card-slide {
  min-width: 100%;
  width: 100%;
  flex-shrink: 0;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ========== 左右箭头按钮 ========== */
.arrow-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.12);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
  transition: all 0.2s;
}

.arrow-btn:hover {
  background: rgba(0, 0, 0, 0.25);
}

.arrow-btn:active {
  transform: translateY(-50%) scale(0.92);
}

.arrow-btn.disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.arrow-btn.disabled:active {
  transform: translateY(-50%);
}

.arrow-left {
  left: -14px;
}

.arrow-right {
  right: -14px;
}

/* ========== 滑动指示器 ========== */
.slide-indicators {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-bottom: 16px;
}

.indicator-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  cursor: pointer;
}

.indicator-dot.active {
  background: #7c6bff;
  width: 20px;
  border-radius: 3px;
}

/* ========== 卡片内容样式 ========== */

/* 空内容提示 */
.empty-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 0;
  color: #ccc;
  width: 100%;
}

.empty-hint p {
  margin: 8px 0 0;
  font-size: 14px;
  color: #999;
}

/* 照片内容 - 自适应弹窗宽度，不拉伸不压缩 */
.card-image {
  max-width: 100%;
  max-height: 35vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  display: block;
  margin: 0 auto;
}

/* Q&A 内容 */
.card-qa-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.card-qa-question {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
}

.card-qa-answer {
  font-size: 16px;
  color: #333;
  font-weight: 500;
  line-height: 1.6;
}

/* MBTI 内容 */
.card-mbti-content {
  padding: 8px 0;
  width: 100%;
}

.card-mbti-bubbles {
  position: relative;
  width: 100%;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mbti-bubble {
  position: absolute;
  border-radius: 50%;
}

.mbti-bubble-pink {
  width: 50px;
  height: 50px;
  background: rgba(255, 182, 193, 0.4);
  top: 15px;
  left: 20%;
}

.mbti-bubble-blue {
  width: 35px;
  height: 35px;
  background: rgba(173, 216, 230, 0.5);
  top: 10px;
  right: 25%;
}

.mbti-bubble-yellow {
  width: 42px;
  height: 42px;
  background: rgba(255, 223, 186, 0.5);
  bottom: 20px;
  left: 15%;
}

.mbti-bubble-green {
  width: 58px;
  height: 58px;
  background: rgba(144, 238, 144, 0.3);
  bottom: 15px;
  right: 10%;
}

.card-mbti-center {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c8f6e8 0%, #a8e6cf 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.card-mbti-label {
  font-size: 11px;
  color: #666;
  margin-bottom: 4px;
}

.card-mbti-result {
  font-size: 16px;
  font-weight: 600;
  color: #2d6a4f;
  text-align: center;
  line-height: 1.3;
}

/* ========== 消息输入框 ========== */
.message-input-wrapper {
  background: white;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 16px;
}

.message-textarea {
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  color: #333;
  resize: none;
  background: transparent;
  font-family: inherit;
  min-height: 60px;
}

.message-textarea::placeholder {
  color: #ccc;
}

.input-actions-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 12px;
}

.char-count {
  font-size: 13px;
  color: #ccc;
}

/* ========== 底部按钮 ========== */
.action-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.cancel-btn {
  flex: 1;
  height: 48px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 24px;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  transition: background 0.2s;
}

.cancel-btn:hover {
  background: #f5f5f5;
}

.cancel-btn:active {
  background: #eee;
}

.send-btn {
  flex: 2;
  height: 48px;
  background: #7c6bff;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: opacity 0.2s;
}

.send-btn:active {
  opacity: 0.85;
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.send-btn:disabled:active {
  opacity: 0.5;
}

.coin-icon {
  font-size: 14px;
}

.coin-count {
  font-weight: 600;
}

/* ========== VIP提示 ========== */
.vip-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}

.vip-badge {
  background: #07c160;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
}

.vip-text {
  font-size: 13px;
  color: #07c160;
}

.vip-arrow {
  margin-left: 4px;
}

/* ========== 过渡动画 ========== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.zoom-enter-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.zoom-leave-active {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.zoom-enter-from {
  transform: scale(0.92);
  opacity: 0;
}

.zoom-leave-to {
  transform: scale(0.95);
  opacity: 0;
}
</style>
