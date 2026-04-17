import { ref, computed } from 'vue'
import { useToast } from '@/utils/toast'
import { users } from '../data'

export function useSwipeCard(maxViewCount = 3) {
  const { showToast } = useToast()
  const currentIndex = ref(0)
  const viewedCount = ref(0)
  const swipeOffset = ref(0)
  const startX = ref(0)
  const isDragging = ref(false)
  const rotation = ref(0)
  const isAnimating = ref(false)
  const swipeOpacity = ref(1)
  const isExhausted = ref(false) // 标记是否已浏览完所有用户

  const currentUser = computed(() => users[currentIndex.value])

  const cardStyle = computed(() => ({
    transform: `translateX(${swipeOffset.value}px) rotate(${rotation.value}deg)`,
    transition: isDragging.value ? 'none' : 'transform 0.3s ease, opacity 0.15s ease',
    opacity: isAnimating.value ? 0 : 1,
  }))

  const nextUser = () => {
    viewedCount.value++
    if (viewedCount.value >= maxViewCount) {
      isExhausted.value = true
      return 'waiting' // Signal to switch to waiting view
    }
    currentIndex.value = (currentIndex.value + 1) % users.length
    return 'continue'
  }

  const handleSwipe = (direction: 'left' | 'right'): 'continue' | 'waiting' => {
    const targetOffset = direction === 'left' ? -window.innerWidth : window.innerWidth
    swipeOffset.value = targetOffset
    rotation.value = direction === 'left' ? -30 : 30

    setTimeout(() => {
      showToast(direction === 'left' ? '已跳过' : '已喜欢 ' + currentUser.value.nickname)
      isAnimating.value = true
      setTimeout(() => {
        const result = nextUser()
        swipeOffset.value = 0
        rotation.value = 0
        setTimeout(() => { isAnimating.value = false }, 50)
        return result
      }, 150)
    }, 300)
    return 'continue'
  }

  const startY = ref(0)
  let touchHandled = false

  const onTouchStart = (e: TouchEvent) => {
    if (isAnimating.value) return
    // 忽略按钮、输入框等交互元素的触摸
    const target = e.target as HTMLElement
    if (target.closest('button, a, input, textarea, select, .qa-yo-btn, .publish-btn, .moment-btn')) return
    startX.value = e.touches[0].clientX
    startY.value = e.touches[0].clientY
    touchHandled = false
  }

  const onTouchMove = (e: TouchEvent) => {
    if (isAnimating.value) return
    if (startX.value === 0 && startY.value === 0) return
    const diffX = e.touches[0].clientX - startX.value
    const diffY = e.touches[0].clientY - startY.value
    // 只处理水平滑动，忽略垂直滚动
    if (!touchHandled && Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
      touchHandled = true
      isDragging.value = true
    }
    if (!isDragging.value) return
    swipeOffset.value = diffX
    rotation.value = diffX * 0.05
  }

  const onTouchEnd = () => {
    if (isAnimating.value || !isDragging.value) {
      isDragging.value = false
      startX.value = 0
      startY.value = 0
      touchHandled = false
      return
    }
    isDragging.value = false
    startX.value = 0
    startY.value = 0
    touchHandled = false
    if (swipeOffset.value < -100) handleSwipe('left')
    else if (swipeOffset.value > 100) handleSwipe('right')
    else { swipeOffset.value = 0; rotation.value = 0 }
  }

  const onMouseDown = (e: MouseEvent) => {
    if (isAnimating.value) return
    startX.value = e.clientX
    isDragging.value = true

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isDragging.value || isAnimating.value) return
      const diff = moveEvent.clientX - startX.value
      swipeOffset.value = diff
      rotation.value = diff * 0.05
    }

    const onMouseUp = () => {
      isDragging.value = false
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
      if (swipeOffset.value < -100) handleSwipe('left')
      else if (swipeOffset.value > 100) handleSwipe('right')
      else { swipeOffset.value = 0; rotation.value = 0 }
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
  }

  const onReject = (): 'continue' | 'waiting' => {
    swipeOffset.value = -300
    swipeOpacity.value = 0
    const result = nextUser()
    setTimeout(() => {
      swipeOffset.value = 0
      swipeOpacity.value = 1
    }, 200)
    return result
  }

  const onLike = (): 'continue' | 'waiting' => {
    showToast('已喜欢该用户')
    swipeOffset.value = 300
    swipeOpacity.value = 0
    const result = nextUser()
    setTimeout(() => {
      swipeOffset.value = 0
      swipeOpacity.value = 1
    }, 200)
    return result
  }

  const reset = () => {
    viewedCount.value = 0
    currentIndex.value = 0
    swipeOffset.value = 0
    rotation.value = 0
    isAnimating.value = false
    isDragging.value = false
    swipeOpacity.value = 1
    isExhausted.value = false
  }

  return {
    currentUser, currentIndex, viewedCount,
    swipeOffset, isDragging, isAnimating, swipeOpacity, isExhausted,
    cardStyle,
    onTouchStart, onTouchMove, onTouchEnd, onMouseDown,
    onReject, onLike, handleSwipe, nextUser, reset,
  }
}
