<template>
  <div class="mobile-container">
    <!-- 主内容区域 -->
    <main class="main-content">
      <router-view />
    </main>
    
    <!-- 底部导航栏 -->
    <BottomNav v-if="showBottomNav" />
    
    <!-- 侧边抽屉 -->
    <Drawer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from '@/components/mobile/BottomNav.vue'
import Drawer from '@/components/mobile/Drawer.vue'

const route = useRoute()

const showBottomNav = computed(() => {
  return route.meta.showBottomNav !== false
})
</script>

<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  
  &.no-appbar {
    // 首页不显示AppBar时，让内容区域从顶部开始
  }
}
</style>
