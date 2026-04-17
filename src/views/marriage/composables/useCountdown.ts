import { ref, onMounted, onUnmounted } from 'vue'

export function useCountdown() {
  const hours = ref('00')
  const minutes = ref('00')
  const seconds = ref('00')
  let interval: ReturnType<typeof setInterval> | null = null

  const start = () => {
    stop()
    const now = new Date()
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 24, 0, 0)
    let diff = target.getTime() - now.getTime()

    interval = setInterval(() => {
      diff -= 1000
      if (diff <= 0) diff = 24 * 60 * 60 * 1000
      hours.value = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, '0')
      minutes.value = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0')
      seconds.value = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0')
    }, 1000)
  }

  const stop = () => {
    if (interval) {
      clearInterval(interval)
      interval = null
    }
  }

  onUnmounted(stop)

  return { hours, minutes, seconds, start, stop }
}
