<template>
  <div class="career-view">
    <!-- 顶部导航 -->
    <v-tabs
      v-model="activeTab"
      color="primary"
      align-tabs="start"
      class="career-tabs"
    >
      <v-tab value="choice" to="/career/choice">择业</v-tab>
      <v-tab value="part-time" to="/career/part-time">兼职</v-tab>
      <v-tab value="college-entrance" to="/career/college-entrance">高考志愿</v-tab>
    </v-tabs>

    <!-- 子页面渲染 -->
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const activeTab = ref('choice')

// 监听路由变化，同步 tabs 状态
watch(
  () => route.path,
  (path) => {
    if (path.includes('part-time')) {
      activeTab.value = 'part-time'
    } else if (path.includes('college-entrance')) {
      activeTab.value = 'college-entrance'
    } else {
      activeTab.value = 'choice'
    }
  },
  { immediate: true }
)

onMounted(() => {
  appStore.setPageTitle('立业')
})
</script>

<style scoped lang="scss">
.career-view {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.career-tabs {
  flex-shrink: 0;
  border-bottom: 1px solid #eee;
}
</style>
