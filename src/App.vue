<template>
  <v-app>
    <!-- 开发模式下的模拟器包装 -->
    <div :class="{ 'dev-simulator': isDev }">
      <div :class="{ 'iphone-frame': isDev }">
        <div :class="{ 'screen-content': isDev }">
          <router-view />
        </div>
      </div>
    </div>
  </v-app>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const isDev = computed(() => {
  // 只在开发模式且非移动设备上显示模拟器框架
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
  return import.meta.env.DEV && !isMobile && window.innerWidth > 420
})
</script>

<style>
html {
  overflow-x: hidden !important;
  overflow-y: auto !important;
}
</style>
