<template>
  <div class="career-view">
    <!-- 顶部导航 -->
    <div class="tabs-header">
      <v-tabs
        v-model="activeTab"
        color="primary"
        align-tabs="start"
        class="career-tabs"
      >
        <v-tab value="likes-me" to="/career/likes-me">喜欢我的</v-tab>
        <v-tab value="recent-viewers" to="/career/recent-viewers">最近看过我的</v-tab>
      </v-tabs>

      <!-- 互相喜欢入口 -->
      <div class="mutual-likes-entry" @click="goToMutualLikes">
        <div class="heart-icon-wrapper">
          <v-icon size="20" color="#ff4757">mdi-heart</v-icon>
          <v-icon size="12" color="#ff6b9d" class="heart-small">mdi-heart</v-icon>
        </div>
      </div>
    </div>

    <!-- 子页面渲染 -->
    <template v-if="activeTab === 'likes-me'">
      <LikesMe @openVip="showVipModal = true" />
    </template>
    <template v-else-if="activeTab === 'recent-viewers'">
      <RecentViewers @openVip="showVipModal = true" />
    </template>
    <template v-else-if="activeTab === 'choice' || activeTab === 'part-time' || activeTab === 'college-entrance'">
      <div class="empty-tab-content">
        <p>该功能已下线</p>
      </div>
    </template>
    <router-view v-else v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <!-- VIP会员弹窗 -->
    <VipMembershipModal v-model="showVipModal" @confirm="handleVipConfirm" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'
import LikesMe from '@/views/marriage/LikesMe.vue'
import RecentViewers from '@/views/marriage/RecentViewers.vue'
import VipMembershipModal from '@/components/VipMembershipModal.vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const { showToast } = useToast()

const activeTab = ref('choice')
const showVipModal = ref(false)

// 监听路由变化，同步 tabs 状态
watch(
  () => route.path,
  (path) => {
    if (path.includes('likes-me')) {
      activeTab.value = 'likes-me'
    } else if (path.includes('recent-viewers')) {
      activeTab.value = 'recent-viewers'
    } else if (path.includes('choice') || path.includes('part-time') || path.includes('college-entrance')) {
      activeTab.value = 'part-time'
    } else {
      activeTab.value = 'likes-me'
    }
  },
  { immediate: true }
)

const goToMutualLikes = () => {
  router.push('/mutual-likes')
}

const handleVipConfirm = (packageId: number) => {
  const names: Record<number, string> = { 1: '连续包年', 2: '连续包季', 3: '连续包月' }
  showToast(`成功开通${names[packageId]}会员！`)
}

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

.tabs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
}

.career-tabs {
  flex-shrink: 0;
}

.mutual-likes-entry {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 16px;
  cursor: pointer;
  flex-shrink: 0;
}

.heart-icon-wrapper {
  position: relative;
  width: 20px;
  height: 20px;
}

.heart-icon-wrapper :deep(.v-icon:first-child) {
  position: absolute;
  top: 0;
  left: 0;
}

.heart-small {
  position: absolute;
  bottom: 1px;
  right: -2px;
}


</style>
