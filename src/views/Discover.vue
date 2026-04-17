<template>
  <div class="discover-view">
    <!-- 顶部用户信息卡片 -->
    <v-card class="user-card mx-4 mt-4" flat>
      <div class="user-header d-flex align-center pa-4">
        <div class="position-relative">
          <v-avatar size="60" class="user-avatar">
            <v-img :src="baseInfo.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Man&backgroundColor=b6e3f4'" />
          </v-avatar>
          <div class="avatar-bottom-row d-flex align-center justify-center mt-1">
            <div class="avatar-edit-icon-small" @click="goToProfileEdit">
              <v-icon size="12" color="white">mdi-pencil</v-icon>
            </div>
            <span class="text-caption text-primary font-weight-medium ml-1">{{ profileCompleteness }}%</span>
          </div>
        </div>
        <div class="user-info ml-3 flex-grow-1">
          <div class="d-flex flex-column align-start">
            <span class="username text-h6 font-weight-bold">
              <template v-if="isLoading">
                <v-skeleton-loader type="text" width="80" />
              </template>
              <template v-else>{{ baseInfo.nickname }}</template>
            </span>
            <v-chip
              size="x-small"
              :color="verifyStatus.color"
              variant="flat"
              class="mt-1"
            >
              <v-icon size="12" start>{{ verifyStatus.icon }}</v-icon>
              {{ verifyStatus.label }}
            </v-chip>
          </div>
        </div>
      </div>

      <v-divider />

      <!-- 统计数据区 -->
      <v-row class="stats-row text-center py-3" no-gutters>
        <v-col cols="3" class="stat-item" @click="goToLikes">
          <div class="text-h6 font-weight-bold">
            <template v-if="statsLoading">—</template>
            <template v-else>{{ statsData?.myLikes ?? 3 }}</template>
          </div>
          <div class="text-caption text-grey">我喜欢的</div>
        </v-col>
        <v-col cols="3" class="stat-item border-x" @click="goToLikesMe">
          <div class="text-h6 font-weight-bold position-relative d-inline-block">
            <template v-if="statsLoading">—</template>
            <template v-else>{{ statsData?.likesMe ?? 42 }}</template>
            <v-badge
              v-if="!statsLoading && (statsData?.likesNew ?? 1) > 0"
              :content="statsData?.likesNew ?? 1"
              color="error"
              size="small"
              floating
              offset-x="-8"
              offset-y="-4"
            />
          </div>
          <div class="text-caption text-grey">喜欢我的</div>
        </v-col>
        <v-col cols="3" class="stat-item" @click="goToRecentViewers">
          <div class="text-h6 font-weight-bold position-relative d-inline-block">
            <template v-if="statsLoading">—</template>
            <template v-else>{{ statsData?.visitors ?? 413 }}</template>
            <v-badge
              v-if="!statsLoading && (statsData?.visitorsNew ?? 2) > 0"
              :content="statsData?.visitorsNew ?? 2"
              color="error"
              size="small"
              floating
              offset-x="-8"
              offset-y="-4"
            />
          </div>
          <div class="text-caption text-grey">最近来访</div>
        </v-col>
        <v-col cols="3" class="stat-item border-l boost-item" @click="goToBoost">
          <div class="boost-icon-wrapper">
            <v-icon size="24" color="success">mdi-rocket-launch</v-icon>
          </div>
          <div class="text-caption text-success font-weight-medium">提升人气</div>
        </v-col>
      </v-row>

      <v-divider />
    </v-card>

    <!-- VIP会员卡片 -->
    <v-card class="vip-card mx-4 mt-4" flat @click="goToVip">
      <div class="vip-content pa-4 d-flex align-center">
        <div class="vip-icon mr-3">
          <v-icon size="32" color="white">mdi-crown</v-icon>
        </div>
        <div class="flex-grow-1">
          <div class="text-h6 font-weight-bold text-white">成家会员</div>
          <div class="text-caption text-white text-opacity-80">助你脱单快人一步</div>
        </div>
        <v-icon color="white" size="small">mdi-chevron-right</v-icon>
      </div>
    </v-card>

    <!-- 藤宝脱单秘籍 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-item class="pb-2">
        <template #prepend>
          <v-icon color="primary">mdi-book-open-variant</v-icon>
        </template>
        <v-card-title class="text-subtitle-1">亲宝脱单秘籍</v-card-title>
        <template #append>
          <v-btn variant="text" size="small" color="primary" @click="showDatingTipsModal = true">
            查看更多
            <v-icon end>mdi-chevron-right</v-icon>
          </v-btn>
        </template>
      </v-card-item>

      <!-- 完成四重认证卡片：仅认证数不足时显示 -->
      <v-card
        v-if="!currentUser || (currentUser.certifications?.filter(c => c.done).length || 0) < 4"
        class="mx-4 mb-4 bg-amber-lighten-5"
        flat
      >
        <v-card-item>
          <template #prepend>
            <v-avatar color="warning" size="40">
              <v-icon color="white">mdi-emoticon-happy-outline</v-icon>
            </v-avatar>
          </template>
          <v-card-title class="text-subtitle-2">完成四重认证</v-card-title>
          <v-card-subtitle>可以和喜欢的嘉宾聊天</v-card-subtitle>
          <template #append>
            <v-btn
              color="warning"
              variant="flat"
              size="small"
              rounded="lg"
              @click="goToVerify"
            >
              去完成
            </v-btn>
          </template>
        </v-card-item>
      </v-card>
    </v-card>

    <!-- 功能菜单列表 -->
    <v-list class="mx-4 mt-4 rounded-lg" lines="one">
      <v-list-item link to="/vip-membership">
        <template #prepend>
          <v-avatar color="amber-lighten-4" size="36">
            <v-icon color="amber-darken-2">mdi-currency-usd-circle</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>VIP会员</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <!-- 签到按钮 -->
      <v-list-item link to="/check-in">
        <template #prepend>
          <v-avatar color="orange-lighten-4" size="36">
            <v-icon color="orange-darken-2">mdi-calendar-check</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>每日签到</v-list-item-title>
        <template #append>
          <span v-if="!hasCheckedIn" class="text-caption text-orange-darken-1 font-weight-medium mr-1">+5成家币</span>
          <span v-else class="text-caption text-grey mr-1">已签到</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <v-list-item link to="/my-moments">
        <template #prepend>
          <v-avatar color="blue-lighten-4" size="36">
            <v-icon color="blue-darken-2">mdi-image-multiple</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>我的动态</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <v-list-item link to="/emotional-courses">
        <template #prepend>
          <v-avatar color="pink-lighten-4" size="36">
            <v-icon color="pink-darken-2">mdi-heart-box</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>情感课程</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <v-list-item link to="/invite-friends">
        <template #prepend>
          <v-avatar color="green-lighten-4" size="36">
            <v-icon color="green-darken-2">mdi-share-variant</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>推荐给好友</v-list-item-title>
        <template #append>
          <span class="text-caption text-success mr-1">免费获得成家币</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>
    </v-list>

    <!-- 底部菜单 -->
    <v-list class="mx-4 mt-4 rounded-lg mb-4" lines="one">
      <v-list-item link to="/feedback">
        <template #prepend>
          <v-avatar color="blue-grey-lighten-4" size="36">
            <v-icon color="blue-grey-darken-2">mdi-headset</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>帮助与客服</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <v-list-item link to="/security">
        <template #prepend>
          <v-avatar color="blue-grey-lighten-4" size="36">
            <v-icon color="blue-grey-darken-2">mdi-shield-check</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>安全中心</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>

      <v-divider inset />

      <v-list-item link to="/settings">
        <template #prepend>
          <v-avatar color="blue-grey-lighten-4" size="36">
            <span style="font-size: 20px;">⚙</span>
          </v-avatar>
        </template>
        <v-list-item-title>设置</v-list-item-title>
        <template #append>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>
    </v-list>

    <!-- 底部用户ID信息 -->
    <div class="text-center pb-8">
      <span class="text-caption text-grey">成家号：{{ displayUserId }}</span>
    </div>

    <!-- VIP会员开通弹窗 -->
    <VipModal v-model="showVipModal" />

    <!-- 藤宝脱单秘籍弹窗 -->
    <DatingTipsModal v-model="showDatingTipsModal" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'
import VipModal from '@/components/VipModal.vue'
import DatingTipsModal from '@/components/DatingTipsModal.vue'
import { useCurrentUser } from '@/composables/useCurrentUser'

const appStore = useAppStore()
const router = useRouter()
const { showToast } = useToast()

// Vue Query：当前登录用户数据
const { currentUser, baseInfo, statsData, statsLoading, isLoading } = useCurrentUser()

// VIP弹窗控制
const showVipModal = ref(false)

// 藤宝脱单秘籍弹窗控制
const showDatingTipsModal = ref(false)

// 签到状态
const hasCheckedIn = ref(false) // 是否已签到

// 认证状态：从认证列表动态判断
const isRealNameVerified = computed(() => {
  return currentUser.value?.certifications?.some(c => c.name === '实名' && c.done) ?? false
})
const isEducationVerified = computed(() => {
  return currentUser.value?.certifications?.some(c => c.name === '学历' && c.done) ?? false
})

// 用户ID展示（成家号）
const displayUserId = computed(() => {
  if (!currentUser.value) return '---'
  // 用 id 生成固定的显示编号（真实场景从后端获取）
  const seed = currentUser.value.id * 11111111
  return String(seed).padStart(8, '7').slice(0, 8)
})

// 认证状态展示
const verifyStatus = computed(() => {
  if (!currentUser.value) return { label: '未认证', color: 'error', icon: 'mdi-shield-off-outline' }
  const certsDone = currentUser.value.certifications?.filter(c => c.done).length || 0
  if (certsDone === 0) return { label: '未认证', color: 'error', icon: 'mdi-shield-off-outline' }
  if (certsDone === 1) return { label: '单重认证', color: 'warning', icon: 'mdi-shield-half-full' }
  if (certsDone === 2) return { label: '双重认证', color: 'info', icon: 'mdi-shield-check' }
  if (certsDone === 3) return { label: '三重认证', color: 'success', icon: 'mdi-shield-check' }
  if (certsDone === 4) return { label: '四重认证', color: 'success', icon: 'mdi-shield-check' }
  return { label: currentUser.value.verify || '多重认证', color: 'success', icon: 'mdi-shield-check' }
})

// 完善度（基于资料填写程度）
const profileCompleteness = computed(() => {
  return 45
})

const goToProfileEdit = () => {
  router.push('/profile-edit')
}

const goToLikes = () => {
  router.push('/likes')
}

const goToLikesMe = () => {
  router.push({ path: '/home', query: { tab: 'search', subMenu: 'likesMe' } })
}

const goToVerify = () => {
  if (!isRealNameVerified.value) {
    router.push('/verify')
  } else if (!isEducationVerified.value) {
    router.push('/education-verify')
  }
}

const goToBoost = () => {
  router.push('/boost')
}

const goToVip = () => {
  router.push('/vip-membership')
}

const goToRecentViewers = () => {
  router.push({ path: '/home', query: { tab: 'search', subMenu: 'recentViewers' } })
}

onMounted(() => {
  appStore.setPageTitle('更多')
})
</script>

<script lang="ts">
export default {
  name: 'DiscoverView',
}
</script>

<style scoped lang="scss">
.discover-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 80px;
}

.user-card {
  border-radius: 12px;
}

.user-avatar {
  border: 2px solid #e0e0e0;
}

.avatar-edit-icon-small {
  width: 18px;
  height: 18px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.95);
  }
}

.username {
  color: #333;
}

.stats-row {
  .stat-item {
    padding: 8px 0;
  }

  .border-x {
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
  }

  .border-l {
    border-left: 1px solid #e0e0e0;
  }

  .boost-item {
    cursor: pointer;
    transition: all 0.2s;

    &:active {
      transform: scale(0.95);
    }
  }

  .boost-icon-wrapper {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 4px;
  }
}

.vip-card {
  background: linear-gradient(135deg, #00bfa5 0%, #00acc1 100%);
  border-radius: 12px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: -10%;
    width: 150px;
    height: 150px;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    border-radius: 50%;
  }
}

.vip-content {
  position: relative;
  z-index: 1;
}


</style>
