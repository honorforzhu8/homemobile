<template>
  <div class="image-lock-overlay" :class="`overlay-${type}`">
    <div class="overlay-content">
      <slot></slot>
    </div>
    <div class="overlay-mask"></div>
    <div class="overlay-glow" v-if="showGlow"></div>
    <div class="overlay-shine" v-if="showShine"></div>
    <div class="overlay-line" v-if="showLine"></div>
  </div>
</template>

<script setup lang="ts">
export interface ImageLockOverlayProps {
  type?: 'orange' | 'blue' | 'green' | 'purple' | 'gradient'
  showGlow?: boolean
  showShine?: boolean
  showLine?: boolean
}

withDefaults(defineProps<ImageLockOverlayProps>(), {
  type: 'orange',
  showGlow: true,
  showShine: false,
  showLine: false
})
</script>

<style scoped>
.image-lock-overlay {
  position: relative;
  overflow: hidden;
  border-radius: inherit;
}

.overlay-content {
  position: relative;
  z-index: 2;
}

/* 橙色主题 */
.overlay-orange .overlay-mask {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
}

.overlay-orange .overlay-glow {
  background: radial-gradient(circle, rgba(255, 152, 0, 0.15) 0%, transparent 70%);
}

.overlay-orange .overlay-line {
  background: linear-gradient(90deg, transparent, #FF9800 20%, #FF5722 80%, transparent);
}

/* 蓝色主题 */
.overlay-blue .overlay-mask {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
}

.overlay-blue .overlay-glow {
  background: radial-gradient(circle, rgba(33, 150, 243, 0.15) 0%, transparent 70%);
}

.overlay-blue .overlay-line {
  background: linear-gradient(90deg, transparent, #2196F3 20%, #64B5F6 80%, transparent);
}

/* 绿色主题 */
.overlay-green .overlay-mask {
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
}

.overlay-green .overlay-glow {
  background: radial-gradient(circle, rgba(76, 175, 80, 0.15) 0%, transparent 70%);
}

.overlay-green .overlay-line {
  background: linear-gradient(90deg, transparent, #4CAF50 20%, #66BB6A 80%, transparent);
}

/* 紫色主题 */
.overlay-purple .overlay-mask {
  background: linear-gradient(135deg, #f3e5f5 0%, #e1bee7 50%, #ce93d8 100%);
}

.overlay-purple .overlay-glow {
  background: radial-gradient(circle, rgba(156, 39, 176, 0.15) 0%, transparent 70%);
  animation: pulse 3s ease-in-out infinite;
}

.overlay-purple .overlay-line {
  background: linear-gradient(90deg, transparent, #9C27B0 20%, #BA68C8 80%, transparent);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

/* 渐变主题 */
.overlay-gradient .overlay-mask {
  background: linear-gradient(135deg, #FF9800 0%, #FF5722 100%);
}

.overlay-gradient .overlay-glow {
  background: radial-gradient(circle, rgba(255, 87, 34, 0.2) 0%, transparent 70%);
}

.overlay-gradient .overlay-line {
  background: linear-gradient(90deg, transparent, #FF9800 20%, #FF5722 80%, transparent);
}

/* 蒙层 */
.overlay-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.6;
  backdrop-filter: blur(4px);
}

/* 光晕 */
.overlay-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200%;
  height: 200%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.8;
}

/* 光泽动画 */
.overlay-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  z-index: 3;
  pointer-events: none;
  transition: left 0.5s;
}

.image-lock-overlay:hover .overlay-shine {
  left: 100%;
}

/* 装饰线条 */
.overlay-line {
  position: absolute;
  height: 3px;
  opacity: 0.8;
  z-index: 2;
  pointer-events: none;
}

.overlay-line.top {
  top: 0;
  left: 0;
  right: 0;
}

.overlay-line.bottom {
  bottom: 0;
  left: 0;
  right: 0;
}
</style>
