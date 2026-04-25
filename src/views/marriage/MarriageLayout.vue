<template>
  <div class="marriage-page">
    <!-- 顶部标签栏 -->
    <div class="header-tabs">
      <div class="tabs">
        <div
          v-for="tab in tabs"
          :key="tab.key"
          class="tab"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </div>
      </div>
      <div class="header-actions">
        <div v-if="showHistoryBtn" class="icon-btn" @click="activeFamilySubMenu.value === 'featured' ? router.push('/ideal-history') : router.push('/history')">
          <HistoryIcon />
        </div>
        <div v-if="showSettingsBtn" class="icon-btn" @click="router.push('/preference')">
          <SettingsIcon />
        </div>
      </div>
    </div>

    <!-- 双爱心图标 - 仅在最近看过我的页面上方显示 -->
    <div v-if="activeTab === 'search' && activeFamilySubMenu === 'recentViewers'" class="double-heart-above" @click="goToMutualLikes">
      <div class="heart-icon-wrapper">
        <v-icon size="24" color="#ff4757">mdi-heart</v-icon>
        <v-icon size="14" color="#ff6b9d" class="heart-small">mdi-heart</v-icon>
      </div>
    </div>

    <!-- 脚印图标、筛选图标和搜索图标 - 仅在理想型页面上方显示 -->
    <div v-if="(activeTab === 'search' && activeFamilySubMenu === 'ideal') || activeTab === 'ideal'" class="footprint-and-search">
      <div class="footprint-above" @click="router.push('/ideal-history')">
        <div class="footprint-icon-wrapper">
          <FootprintIcon />
        </div>
      </div>
      <div class="filter-above" @click="onFilterClick">
        <div class="filter-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
        </div>
      </div>
      <div class="search-above" @click="onSearchClick">
        <div class="search-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      </div>
    </div>

    <!-- 成家页面二级菜单 -->
    <div v-if="activeTab === 'search'" class="sub-menu-bar">
      <div class="sub-menu-scroll">
        <div
          v-for="menu in familySubMenus"
          :key="menu.key"
          class="sub-menu-item"
          :class="{ active: activeFamilySubMenu === menu.key }"
          @click="switchSubMenu(menu.key)"
        >
          {{ menu.label }}
          <span v-if="menu.key === 'fate' && remainingRejectCount > 0" class="menu-badge">{{ remainingRejectCount }}</span>
          <span v-if="menu.key === 'recentViewers' && recentViewersCount > 0" class="menu-badge">{{ recentViewersCount }}</span>
        </div>
      </div>
    </div>

    <!-- 认证提示横幅 - 觅缘页面 -->
    <div v-if="activeTab === 'search' && !isAuthenticated && activeFamilySubMenu === 'fate' && fateViewMode === 'card'" class="auth-banner">
      <div class="auth-content">
        <div class="auth-text">
          <div class="auth-title">你还没有完成认证 😭</div>
          <div class="auth-subtitle">完成认证才能和喜欢的嘉宾聊天哦</div>
        </div>
        <button class="auth-btn" @click="router.push('/verify')">立即认证</button>
      </div>
    </div>

    <!-- 精选页面 -->
    <Featured v-if="activeTab === 'featured'" @openCoinRecharge="openCoinRecharge" />

    <!-- 理想型页面 -->
    <IdealType v-if="activeTab === 'ideal'" @openCoinRecharge="openCoinRecharge" />

    <!-- 成家 - 觅缘 -->
    <template v-if="activeTab === 'search' && activeFamilySubMenu === 'fate'">
      <FateCard
        v-if="fateViewMode === 'card'"
        ref="fateCardRef"
        @sayHi="onSayHi"
        @sendNote="onSendNote"
        @exhausted="goToWaiting"
        @shareUser="showToast('分享功能开发中...')"
        @reportUser="showToast('举报功能开发中...')"
        @blockUser="showToast('已屏蔽该用户')"
        @mbtiTest="showToast('查看MBTI合拍度')"
        @privateMessage="showToast('私信功能开发中...')"
        @comment="showToast('查看评论')"
        @likeMoment="showToast('点赞成功')"
        @publish="onPublish"
        @ipInfo="showToast('IP属地信息')"
        @reject="onReject"
      />
      <FateWaiting
        v-else-if="fateViewMode === 'waiting'"
        @reject="goToWaiting"
        @sendNote="onSendNote"
        @like="goToWaiting"
        @massExposure="showToast('海量曝光功能开发中...')"
        @moreGuests="showToast('更多嘉宾功能正在开发中...')"
        @manualMatch="showToast('人工牵线功能开发中...')"
        @likedPeople="goToLikedPeople"
        @compatiblePeople="goToSoulTest"
        @loveCourse="showToast('恋爱课程功能开发中...')"
        @moreDynamics="showToast('更多动态功能开发中...')"
      />
    </template>

    <!-- 成家 - 心印测试 -->
    <SoulTest v-if="activeTab === 'search' && activeFamilySubMenu === 'soulTest'" />

    <!-- 成家 - 精选 -->
    <Featured v-if="activeTab === 'search' && activeFamilySubMenu === 'featured'" @openCoinRecharge="openCoinRecharge" />

    <!-- 成家 - 理想型 -->
    <IdealType v-if="activeTab === 'search' && activeFamilySubMenu === 'ideal'" @openCoinRecharge="openCoinRecharge" />

    <!-- 成家 - 喜欢我的 -->
    <LikesMe v-if="activeTab === 'search' && activeFamilySubMenu === 'likesMe'" @openVip="showVipModal = true" />

    <!-- 成家 - 最近看过我的 -->
    <RecentViewers v-if="activeTab === 'search' && activeFamilySubMenu === 'recentViewers'" @openVip="showVipModal = true" />

    <!-- VIP会员弹窗 -->
    <VipMembershipModal v-model="showVipModal" @confirm="handleVipConfirm" />

    <!-- 充值弹窗（由子组件触发） -->
    <CoinRechargeModal
      v-model="showRechargeModal"
      :user-avatar="selectedGiftUser?.avatar"
      @recharge="handleRecharge"
    />

    <!-- WhisperModal 悄悄话弹窗 -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="whisperTargetUser"
      :remaining-count="remainingWhisperCount"
      placeholder="写点什么..."
      @send="onWhisperSend"
    />

    <!-- 理想型搜索弹窗 -->
    <IdealTypeSearchModal
      v-model="showIdealTypeSearchModal"
      @search="onIdealTypeSearch"
    />
    
    <!-- 理想型筛选弹窗 -->
    <IdealTypeFilterModal
      v-model="showIdealTypeFilterModal"
      @confirm="handleIdealTypeFilterConfirm"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'
import HistoryIcon from '@/components/icons/HistoryIcon.vue'
import SettingsIcon from '@/components/icons/SettingsIcon.vue'
import FootprintIcon from '@/components/icons/FootprintIcon.vue'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'
import VipMembershipModal from '@/components/VipMembershipModal.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import IdealTypeSearchModal from '@/components/IdealTypeSearchModal.vue'
import IdealTypeFilterModal from '@/components/IdealTypeFilterModal.vue'
import Featured from './Featured.vue'
import IdealType from './IdealType.vue'
import SoulTest from './SoulTest.vue'
import LikesMe from './LikesMe.vue'
import RecentViewers from './RecentViewers.vue'
import FateCard from './FateCard.vue'
import FateWaiting from './FateWaiting.vue'
import { users } from './data'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 标签栏
const tabs = [
  { key: 'search', label: '成家' },
]
const activeTab = ref('search')

// 二级菜单
const familySubMenus = [
  { key: 'fate', label: '觅缘' },
  { key: 'soulTest', label: '心印测试' },
  { key: 'featured', label: '精选' },
  { key: 'ideal', label: '理想型' },
  { key: 'likesMe', label: '喜欢我的' },
  { key: 'recentViewers', label: '最近看过我的' },
]
const activeFamilySubMenu = ref('fate')

// 觅缘页面视图模式
const fateViewMode = ref<'card' | 'waiting'>('card')
const fateCardRef = ref<InstanceType<typeof FateCard> | null>(null)

// 剩余不喜欢次数（徽章显示）
const remainingRejectCount = ref(3)

// 最近看过我的人数（徽章显示）
const recentViewersCount = ref(2)

// 认证状态
const isAuthenticated = ref(false)

// 弹窗控制
const showVipModal = ref(false)
const showRechargeModal = ref(false)
const selectedGiftUser = ref<any>(null)

// WhisperModal 状态
const showWhisperModal = ref(false)
const remainingWhisperCount = ref(1)
const whisperTargetUser = ref<any>(null)

// 理想型搜索弹窗状态
const showIdealTypeSearchModal = ref(false)
// 理想型筛选弹窗状态
const showIdealTypeFilterModal = ref(false)

const showHistoryBtn = computed(() => activeTab.value === 'search' && (activeFamilySubMenu.value === 'fate' && fateViewMode.value === 'card' || activeFamilySubMenu.value === 'featured'))
const showSettingsBtn = computed(() => activeTab.value === 'search' && activeFamilySubMenu.value === 'fate' && fateViewMode.value === 'card')

const switchSubMenu = (key: string) => {
  activeFamilySubMenu.value = key
  if (key === 'fate') {
    fateViewMode.value = 'card'
    fateCardRef.value?.reset()
  }
}

// 跳转到互相喜欢页面
const goToMutualLikes = () => {
  router.push('/mutual-likes')
}

// 跳转到心印测试页面
const goToSoulTest = () => {
  activeFamilySubMenu.value = 'soulTest'
}

// 跳转到喜欢的人页面
const goToLikedPeople = () => {
  console.log('[MarriageLayout] 跳转到喜欢的人页面 /likes')
  router.push('/likes')
}

// 跳转到最近看过我的页面（觅缘回看）
const goToRecentViewers = () => {
  activeFamilySubMenu.value = 'recentViewers'
}



const backToCard = () => {
  fateViewMode.value = 'card'
  fateCardRef.value?.reset()
}

const goToWaiting = () => {
  fateViewMode.value = 'waiting'
}

const onReject = () => {
  if (remainingRejectCount.value > 0) {
    remainingRejectCount.value--
  }
}

const onSayHi = (topic: string) => {
  const current = users[0]
  whisperTargetUser.value = {
    avatar: current.avatar,
    nickname: current.nickname,
    meta: `${current.age}岁 · ${current.school}`,
    age: current.age,
  }
  showWhisperModal.value = true
}

const onSendNote = () => {
  const current = users[0]
  whisperTargetUser.value = {
    avatar: current.avatar,
    nickname: current.nickname,
    meta: `${current.age}岁 · ${current.school}`,
    age: current.age,
  }
  showWhisperModal.value = true
}

const onWhisperSend = (content: string) => {
  showToast('悄悄话已发送！')
  showWhisperModal.value = false
  remainingWhisperCount.value--
}

const openCoinRecharge = () => {
  selectedGiftUser.value = null
  showRechargeModal.value = true
}

const handleVipConfirm = (packageId: number) => {
  const names: Record<number, string> = { 1: '连续包年', 2: '连续包季', 3: '连续包月' }
  showToast(`成功开通${names[packageId]}会员！`)
}

const handleRecharge = (packageId: number) => {
  showToast(`成功充值套餐 ${packageId}`)
  showRechargeModal.value = false
}

const onPublish = () => {
  // 跳转到社区页面打开发布弹窗
  router.push('/community?publish=true')
}

const onFilterClick = () => {
  // 如果已经在理想型页面，则显示筛选模态框
  if ((activeTab.value === 'search' && activeFamilySubMenu.value === 'ideal') || activeTab.value === 'ideal') {
    showIdealTypeFilterModal.value = true
  } 
  // 如果不在理想型页面，则跳转到理想型页面并自动显示筛选模态框
  else {
    router.push({ path: '/home', query: { tab: 'search', subMenu: 'ideal', showFilter: 'true' } })
  }
}

const onSearchClick = () => {
  // 在理想型页面时显示搜索弹窗
  if (activeFamilySubMenu.value === 'ideal') {
    showIdealTypeSearchModal.value = true
  } else {
    router.push('/search')
  }
}

// 理想型搜索处理
const handleIdealTypeFilterConfirm = (tags: string[], location: string, age: string) => {
  // 确保用户正在查看理想型页面
  activeFamilySubMenu.value = 'ideal'
  
  // 这里可以添加筛选条件的存储逻辑，或者直接显示提示
  showToast(`已为您找到符合条件的理想型人选`)
}

const onIdealTypeSearch = (keyword: string) => {
  // 跳转到search页面，携带搜索关键词
  router.push({ path: '/search', query: { keyword } })
}

// 路由参数支持
onMounted(() => {
  // 处理 subMenu 参数
  const subMenuParam = route.query.subMenu as string
  if (subMenuParam && familySubMenus.some(m => m.key === subMenuParam)) {
    activeFamilySubMenu.value = subMenuParam
  }
  
  // 处理 tab 参数
  const tabParam = route.query.tab as string
  if (tabParam === 'search') {
    activeTab.value = 'search'
  } else if (tabParam === 'featured') {
    activeFamilySubMenu.value = 'featured'
  }
  
  // 检查是否需要切换到 waiting 视图
  const viewParam = route.query.view as string
  if (viewParam === 'waiting' && activeFamilySubMenu.value === 'fate') {
    fateViewMode.value = 'waiting'
  }
  
  // 检查是否需要自动显示筛选模态框
  const showFilterParam = route.query.showFilter as string
  if (showFilterParam === 'true' && ((activeTab.value === 'search' && activeFamilySubMenu.value === 'ideal') || activeTab.value === 'ideal')) {
    showIdealTypeFilterModal.value = true
  }
})
</script>

<style scoped>
.marriage-page { min-height: 100vh; background: linear-gradient(135deg, #ffeef8 0%, #fff5f5 50%, #ffe8f0 100%); }

.header-tabs { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.tabs { display: flex; gap: 20px; }
.tab { font-size: 16px; font-weight: 500; color: #999; padding: 8px 0; position: relative; cursor: pointer; }
.tab.active { color: #ff6b9d; font-weight: 600; }
.tab.active::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 24px; height: 3px; background: linear-gradient(90deg, #ff6b9d, #ff8fab); border-radius: 2px; }

/* 双爱心图标 - 在子菜单上方 */
.double-heart-above {
  display: flex;
  justify-content: center;
  padding: 0 16px 8px;
  margin-top: -8px;
  cursor: pointer;
}

/* 脚印和搜索图标容器 */
.footprint-and-search {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  padding: 0 16px 8px;
  margin-top: -8px;
}

/* 脚印图标 - 在子菜单上方 */
.footprint-above {
  cursor: pointer;
}

.footprint-icon-wrapper {
  width: 24px;
  height: 24px;
  color: #ff6b9d;
}

/* 筛选图标 - 在子菜单上方 */
.filter-above {
  cursor: pointer;
}

.filter-icon-wrapper {
  width: 24px;
  height: 24px;
  color: #666;
}

/* 搜索图标 - 在子菜单上方 */
.search-above {
  cursor: pointer;
}

.search-icon-wrapper {
  width: 24px;
  height: 24px;
  color: #666;
}

.heart-icon-wrapper {
  position: relative;
  width: 24px;
  height: 24px;
}

.heart-icon-wrapper :deep(.v-icon:first-child) {
  position: absolute;
  top: 0;
  left: 0;
}

.heart-small {
  position: absolute;
  bottom: 2px;
  right: -2px;
}
.header-actions { display: flex; gap: 12px; }
.icon-btn { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.8); display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.icon-btn svg { width: 18px; height: 18px; color: #666; }

.sub-menu-bar { background: white; border-radius: 24px; padding: 8px 0; margin-bottom: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); overflow: hidden; }
.sub-menu-scroll { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 0 8px; }
.sub-menu-scroll::-webkit-scrollbar { display: none; }
.sub-menu-item { flex-shrink: 0; padding: 10px 16px; font-size: 14px; color: #666; cursor: pointer; border-radius: 18px; white-space: nowrap; user-select: none; position: relative; }
.sub-menu-item.active { color: #000; font-weight: 700; }
.menu-badge { position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; padding: 0 5px; background: #ff4757; color: #fff; font-size: 11px; font-weight: 600; border-radius: 9px; display: flex; align-items: center; justify-content: center; }

.auth-banner { background: linear-gradient(90deg, #fff8e7 0%, #fff3d6 100%); border-radius: 12px; padding: 14px 16px; margin-bottom: 16px; border: 1px solid #ffe4b5; }
.auth-content { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.auth-title { font-size: 14px; font-weight: 600; color: #8b6914; margin-bottom: 4px; }
.auth-subtitle { font-size: 12px; color: #b8954e; }
.auth-btn { background: linear-gradient(90deg, #52c41a, #73d13d); color: white; border: none; padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; box-shadow: 0 2px 8px rgba(82,196,26,0.3); }


</style>
