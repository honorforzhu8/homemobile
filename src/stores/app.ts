import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 状态
  const drawer = ref(false)
  const loading = ref(false)
  const theme = ref<'light' | 'dark'>('light')
  const pageTitle = ref('首页')
  
  // 用户信息
  const user = ref<{
    id: string
    name: string
    avatar: string
  } | null>(null)
  
  // 计算属性
  const isLoggedIn = computed(() => !!user.value)
  
  // 方法
  function toggleDrawer() {
    drawer.value = !drawer.value
  }
  
  function setDrawer(value: boolean) {
    drawer.value = value
  }
  
  function setLoading(value: boolean) {
    loading.value = value
  }
  
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }
  
  function setPageTitle(title: string) {
    pageTitle.value = title
  }
  
  function setUser(userData: typeof user.value) {
    user.value = userData
  }
  
  function logout() {
    user.value = null
  }
  
  return {
    // 状态
    drawer,
    loading,
    theme,
    pageTitle,
    user,
    // 计算属性
    isLoggedIn,
    // 方法
    toggleDrawer,
    setDrawer,
    setLoading,
    toggleTheme,
    setPageTitle,
    setUser,
    logout,
  }
})
