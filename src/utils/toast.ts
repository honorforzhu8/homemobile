import { ref } from 'vue'

const toastMessage = ref('')
const toastVisible = ref(false)
let toastTimer: ReturnType<typeof setTimeout> | null = null

// 独立的 showToast 函数
export function showToast(message: string, duration = 2000) {
  if (toastTimer) {
    clearTimeout(toastTimer)
  }
  toastMessage.value = message
  toastVisible.value = true

  // 创建并显示 toast 元素
  const existingToast = document.querySelector('.global-toast')
  if (existingToast) {
    existingToast.remove()
  }

  const toastEl = document.createElement('div')
  toastEl.className = 'global-toast'
  toastEl.textContent = message
  toastEl.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.75);
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 9999;
    pointer-events: none;
    animation: fadeIn 0.2s ease;
  `
  document.body.appendChild(toastEl)

  toastTimer = setTimeout(() => {
    toastVisible.value = false
    if (toastEl.parentNode) {
      toastEl.style.animation = 'fadeOut 0.2s ease'
      setTimeout(() => toastEl.remove(), 200)
    }
  }, duration)
}

export function useToast() {
  const showToastLocal = (message: string, duration = 2000) => {
    if (toastTimer) {
      clearTimeout(toastTimer)
    }
    toastMessage.value = message
    toastVisible.value = true

    // 创建并显示 toast 元素
    const existingToast = document.querySelector('.global-toast')
    if (existingToast) {
      existingToast.remove()
    }

    const toastEl = document.createElement('div')
    toastEl.className = 'global-toast'
    toastEl.textContent = message
    toastEl.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.75);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 14px;
      z-index: 9999;
      pointer-events: none;
      animation: fadeIn 0.2s ease;
    `
    document.body.appendChild(toastEl)

    toastTimer = setTimeout(() => {
      toastVisible.value = false
      if (toastEl.parentNode) {
        toastEl.style.animation = 'fadeOut 0.2s ease'
        setTimeout(() => toastEl.remove(), 200)
      }
    }, duration)
  }

  return {
    toastMessage,
    toastVisible,
    showToast: showToastLocal,
  }
}

// 添加全局样式
const style = document.createElement('style')
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  }
  @keyframes fadeOut {
    from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    to { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
  }
`
document.head.appendChild(style)
