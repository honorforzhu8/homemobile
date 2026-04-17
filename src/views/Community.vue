<template>
  <div class="community-page" @click="handlePageClick">
    <!-- 顶部导航栏 -->
    <div class="top-nav" :class="{ 'dropdown-open': showCityDropdown }">
      <div 
        v-for="tab in topTabs" 
        :key="tab.key"
        class="nav-tab"
        :class="{ active: activeTopTab === tab.key, 'city-nav-tab': tab.key === 'local' }"
        @click="onTopTabClick(tab)"
      >
        {{ tab.label }}
        <span 
          v-if="tab.hasDropdown" 
          class="dropdown-icon"
          @click.stop="toggleSubTabs(tab)"
        >
          ▼
        </span>
      </div>

      <!-- 城市选择下拉菜单（从同城按钮下方弹出） -->
      <div v-if="showCityDropdown" class="city-dropdown" @click.stop>
        <div class="city-dropdown-body">
          <div class="my-cities">
            <div class="section-title">我的城市</div>
            <div class="city-tags">
              <div 
                v-for="city in myCities" 
                :key="city"
                class="city-tag"
                :class="{ active: selectedCity === city }"
                @click="selectCityFromDropdown(city)"
              >
                <span class="city-name">{{ city }}</span>
              </div>
              <div class="city-tag add-city" @click="addCity">
                <span class="add-icon">+</span>
              </div>
            </div>
          </div>
          <div class="hot-cities">
            <div class="section-title">热门城市</div>
            <div class="city-grid">
              <div 
                v-for="city in ['北京', '上海', '广州', '深圳', '杭州', '成都', '南京', '武汉']" 
                :key="city"
                class="city-grid-item"
                :class="{ active: selectedCity === city }"
                @click="selectCityFromDropdown(city)"
              >
                {{ city }}
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>

    <!-- 二级标签栏 -->
    <div class="sub-tabs">
      <div
        v-for="tab in subTabs"
        :key="tab.key"
        class="sub-tab"
        :class="{ 
          active: activeSubTab === tab.key,
          'city-tab': tab.isCity,
          'city-tag': tab.hasPriority,
          'add-tab': tab.label === '+'
        }"
        @click="onSubTabClick(tab)"
      >
        <template v-if="tab.tag">
          {{ tab.label }}
          <span class="tag">{{ tab.tag }}</span>
        </template>
        <template v-else>
          {{ tab.label }}
        </template>
      </div>

    </div>

    <!-- 找搭子邀请横幅 -->
    <div v-if="isPartnerTab" class="partner-banner">
      <div class="banner-content">
        <div class="banner-icon">🎭</div>
        <div class="banner-text">
          <div class="banner-title">不想落单？快快发起你的搭子邀请</div>
          <div class="banner-subtitle"># 在线找搭子</div>
        </div>
      </div>
      <button class="invite-btn" @click="onInvitePartner">立即发起</button>
    </div>

    <!-- 诚意帖横幅 -->
    <div v-if="isSincereTab" class="sincere-banner">
      <div class="banner-content">
        <div class="banner-icon">
          <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=100&h=100&fit=crop" alt="couple" />
        </div>
        <div class="banner-text">
          <div class="banner-title">一个真诚的交友邀请，应该是怎样的</div>
          <div class="banner-subtitle"># 我想交朋友，不是谈恋爱</div>
        </div>
      </div>
      <button class="invite-btn" @click="onShareSincere">去分享</button>
    </div>

    <!-- 我关注的人（仅在关注-全部子标签显示） -->
    <div v-if="isFollowingAllTab" class="following-users-section">
      <div class="section-header" @click="goToFollowingList">
        <span class="section-title">我关注的人 <span class="count">{{ followingUsers.length }}</span></span>
        <span class="arrow">›</span>
      </div>
      <div class="following-users-list">
        <div 
          v-for="user in followingUsers" 
          :key="user.id" 
          class="following-user-item"
          @click="goToUserProfile(user.id)"
        >
          <div class="user-avatar-wrapper">
            <img :src="user.avatar" :alt="user.nickname" class="user-avatar">
            <div v-if="user.isOnline" class="online-dot"></div>
          </div>
          <div class="user-info">
            <div class="user-name-row">
              <span class="user-name">{{ user.nickname }}</span>
              <span v-if="user.gender" class="gender-icon">
                <svg v-if="user.gender === 'female'" width="12" height="12" viewBox="0 0 24 24" fill="#ff6b9d">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                </svg>
                <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="#4a90d9">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                </svg>
              </span>
            </div>
            <div v-if="user.tag" class="user-tag">{{ user.tag }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 家园话题模块（仅在热门-全部显示） -->
    <VillageTopics 
      v-if="isHotAllTab" 
      :topic-pages="topicPages"
      @view-all="viewAllTopics"
      @topic-click="goToTopic"
    />

    <!-- 动态列表 -->
    <div class="moments-list">
      <MomentCard
        v-for="(moment, index) in moments"
        :key="index"
        :moment="moment"
        :show-expand="activeSubTab !== 'marriageTheory'"
        @user-click="onUserAvatarClick"
        @follow="onToggleFollow"
        @more="onMore"
        @like="onToggleLike"
        @comment="onComment"
        @yo="onYo"
        @message="onMessageUser"
        @preview-image="previewImage"
        @topic-click="onTopicClick"
        @activity="onActivity"
        @post-same="onPostSame"
      />
    </div>

    <!-- 发布按钮 -->
    <button class="publish-btn" @click="onPublish">
      <span class="plus-icon">+</span>
    </button>

    <!-- 城市选择弹窗 -->
    <CitySelector
      v-model="showCitySelector"
      :default-province="selectedProvince"
      :default-city="selectedCity"
      @confirm="onCityConfirm"
    />

    <!-- 发布弹窗 -->
    <PublishModal
      :visible="showPublishModal"
      @close="showPublishModal = false"
      @publish-success="onPublishSuccess"
    />

    <!-- 私信弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="selectedUser"
      :remaining-count="remainingWhisperCount"
      placeholder="发条消息给TA吧～"
      @send="onWhisperSend"
    />

    <!-- 解锁匿名身份弹窗 -->
    <div v-if="showUnlockModal" class="unlock-modal-overlay" @click="showUnlockModal = false">
      <div class="unlock-modal" @click.stop>
        <div class="unlock-header">
          <img :src="unlockAvatar" class="unlock-avatar" alt="avatar" />
        </div>
        <div class="unlock-title">解锁匿名身份</div>
        <div class="unlock-input-wrapper">
          <textarea 
            v-model="unlockReason"
            class="unlock-textarea" 
            placeholder="申请理由..."
            rows="3"
          ></textarea>
        </div>
        <div class="unlock-btn" @click="onUnlockConfirm">申请解锁身份30成家币</div>
        <div class="unlock-refund">如果对方未同意，成家币会全额返还</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MomentCard from '@/components/MomentCard.vue'
import VillageTopics from '@/components/VillageTopics.vue'
import PublishModal from '@/components/PublishModal.vue'
import CitySelector from '@/components/CitySelector.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import { topicPages } from '@/data/community'
import { useUserProfile } from '@/composables/useUserProfile'
import {
  globalData,
  initData,
  fetchMoments,
  toggleMomentLike,
  toggleFollow,
  publishMoment,
  type Moment,
} from '@/services/dataService'

const router = useRouter()
const route = useRoute()

// ==================== 状态管理 ====================

// 顶部标签
const topTabs = [
  { key: 'following', label: '关注' },
  { key: 'local', label: '同城', hasDropdown: true },
  { key: 'hot', label: '热门' },
]
const activeTopTab = ref('following')

// 顶部标签点击处理
const onTopTabClick = (tab: { key: string; hasDropdown?: boolean }) => {
  activeTopTab.value = tab.key
}

// 下拉箭头点击处理
const toggleSubTabs = (tab: { key: string; hasDropdown?: boolean }) => {
  // 点击下拉箭头时，如果当前不是"同城"标签，切换到"同城"
  if (activeTopTab.value !== 'local') {
    activeTopTab.value = 'local'
  }
  // 切换城市下拉菜单
  showCityDropdown.value = !showCityDropdown.value
}

// 二级标签点击处理
const onSubTabClick = (tab: { key: string; label: string; isCity?: boolean }) => {
  activeSubTab.value = tab.key
  // 点击非同城标签时关闭城市下拉菜单
  if (!tab.isCity) {
    closeCityDropdown()
  }
}

// 二级标签（根据顶部标签切换）
const subTabsConfig: Record<string, Array<{ key: string; label: string; isCity?: boolean; hasPriority?: boolean }>> = {
  local: [
    { key: 'all', label: '全部' },
    { key: 'partner', label: '找搭子' },
    { key: 'sincere', label: '诚意帖' },
    { key: 'hometown', label: '同乡' },
    { key: 'latest', label: '最新' },
  ],
  hot: [
    { key: 'all', label: '全部' },
    { key: 'treehole', label: '树洞' },
    { key: 'alumni', label: '校友' },
    { key: 'peer', label: '同行' },
    { key: 'marriageTheory', label: '婚恋理论实践' },
  ],
  following: [
    { key: 'all', label: '全部' },
    { key: 'following', label: '关注' },
    { key: 'like', label: '喜欢' },
  ],
}
const subTabs = computed(() => subTabsConfig[activeTopTab.value] || [])
const activeSubTab = ref('all')

// 初始化数据
onMounted(() => {
  initData()
  
  // 检查路由参数，设置选中的标签
  const query = route.query
  if (query.topTab && typeof query.topTab === 'string') {
    activeTopTab.value = query.topTab
  }
  if (query.subTab && typeof query.subTab === 'string') {
    activeSubTab.value = query.subTab
  }
})

// 根据当前选中的标签返回对应的动态列表（从全局数据获取）
const moments = computed(() => {
  if (activeTopTab.value === 'local') {
    if (activeSubTab.value === 'partner') return globalData.partnerMoments
    if (activeSubTab.value === 'sincere') return globalData.sincereMoments
    if (activeSubTab.value === 'hometown') return globalData.hometownMoments
    if (activeSubTab.value === 'latest') return globalData.latestMoments
    return globalData.allMoments
  }

  if (activeTopTab.value === 'hot') {
    if (activeSubTab.value === 'treehole') return globalData.treeHoleMoments
    if (activeSubTab.value === 'alumni') return globalData.alumniMoments
    if (activeSubTab.value === 'peer') return globalData.peerMoments
    if (activeSubTab.value === 'marriageTheory') return globalData.marriageTheoryMoments
    return [...globalData.treeHoleMoments, ...globalData.alumniMoments, ...globalData.peerMoments, ...globalData.marriageTheoryMoments]
  }

  if (activeTopTab.value === 'following') {
    if (activeSubTab.value === 'following') return globalData.followingListMoments
    if (activeSubTab.value === 'like') return globalData.likeMoments
    return [...globalData.followingListMoments, ...globalData.likeMoments]
  }

  return globalData.allMoments
})

// 计算属性
const isPartnerTab = computed(() => activeTopTab.value === 'local' && activeSubTab.value === 'partner')
const isSincereTab = computed(() => activeTopTab.value === 'local' && activeSubTab.value === 'sincere')
const isHotAllTab = computed(() => activeTopTab.value === 'hot' && activeSubTab.value === 'all')
const isFollowingTab = computed(() => activeTopTab.value === 'following')
const isFollowingSubTab = computed(() => activeTopTab.value === 'following' && activeSubTab.value === 'following')
const isFollowingAllTab = computed(() => activeTopTab.value === 'following' && activeSubTab.value === 'all')
const isFollowingOrAllTab = computed(() => activeTopTab.value === 'following' && (activeSubTab.value === 'all' || activeSubTab.value === 'following'))

// 我关注的人数据（使用 Vue Query 获取真实用户信息）
const followingUserIds = [1, 2] // 关注的用户ID

// 使用 Vue Query 获取关注用户的资料
const followingUser1 = useUserProfile(1)
const followingUser2 = useUserProfile(2)

// 转换为列表格式
const followingUsers = computed(() => {
  const users: Array<{
    id: number
    avatar: string
    nickname: string
    gender?: 'male' | 'female'
    tag: string
    isOnline: boolean
  }> = []

  if (followingUser1.user.value) {
    const user = followingUser1.user.value
    users.push({
      id: user.id,
      avatar: user.avatar,
      nickname: user.nickname,
      gender: user.gender,
      tag: user.school,
      isOnline: true,
    })
  }

  if (followingUser2.user.value) {
    const user = followingUser2.user.value
    users.push({
      id: user.id,
      avatar: user.avatar,
      nickname: user.nickname,
      gender: user.gender,
      tag: user.school,
      isOnline: false,
    })
  }

  return users
})

const goToFollowingList = () => {
  router.push('/community/following')
}

// 弹窗状态
const showMoreModal = ref(false)
// ==================== 事件处理 ====================

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const onMessage = () => router.push('/notifications')

const goToUserProfile = (userId: number) => {
  // 社区页面进入的用户主页显示"悄悄话"按钮
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}?source=community`)
}

// 处理头像点击 - 树洞页面弹出解锁弹窗
const onUserAvatarClick = (userId: number) => {
  if (activeTopTab.value === 'hot' && activeSubTab.value === 'treehole') {
    // 树洞页面：根据userId找到对应的moment数据，弹出解锁匿名身份弹窗
    const moment = moments.value.find(m => m.userId === userId)
    if (moment) {
      openUnlockModal(moment.avatar || '', moment.nickname || '匿名用户')
    }
  } else {
    // 其他页面：正常跳转用户主页
    goToUserProfile(userId)
  }
}

const onToggleFollow = async (moment: Moment) => {
  const wasFollowing = moment.isFollowing
  await toggleFollow(moment.userId)
  showToast(!wasFollowing ? '关注成功' : '已取消关注')
}

const onMore = (moment: Moment) => {
  router.push(`/community/more?momentId=${moment.userId}`)
}

const onYo = (moment: Moment) => {
  router.push(`/community/yo?userId=${moment.userId}`)
}

const onMessageUser = (moment: Moment) => {
  // 打开私信弹窗而不是跳转路由
  openWhisperModal(moment)
}

const onComment = (moment: Moment) => {
  router.push(`/post/${moment.id}`)
}

const onToggleLike = async (moment: Moment) => {
  const wasLiked = moment.isLiked
  await toggleMomentLike(moment.userId, activeSubTab.value)
  showToast(!wasLiked ? '点赞成功' : '取消点赞')
}

const previewImage = (images: string[], index: number) => {
  showToast(`预览图片 ${index + 1}/${images.length}`)
}

const onTopicClick = (topic: { name: string } | number) => {
  if (typeof topic === 'number') {
    router.push(`/topic/${topic}`)
  } else {
    // 根据话题名称跳转到对应的话题详情页
    const topicRouteMap: Record<string, string> = {
      '分享三观': '/share-values',
      'share-values': '/share-values',
    }
    if (topicRouteMap[topic.name]) {
      router.push(topicRouteMap[topic.name])
    } else {
      showToast(`查看话题: ${topic.name}`)
    }
  }
}

const onActivity = (activity: { name: string }) => {
  showToast(`查看活动: ${activity.name}`)
}

const onPostSame = () => {
  showToast('发布同款')
}

const onInvitePartner = () => {
  showToast('发起搭子邀请')
}

const onShareSincere = () => {
  // 跳转到微信分享页面
  router.push('/wechat-share')
}

const viewAllTopics = () => {
  router.push('/topics')
}

const goToTopic = (topicId: number) => {
  router.push(`/topic/${topicId}`)
}

// ==================== 发布相关 ====================

const showPublishModal = ref(false)

// ==================== 私信弹窗相关 ====================
const showWhisperModal = ref(false)
const remainingWhisperCount = ref(1)
const selectedUser = ref<{ avatar: string; nickname: string; age?: number; height?: string; meta?: string } | null>(null)

// ==================== 解锁匿名身份弹窗 ====================
const showUnlockModal = ref(false)
const unlockAvatar = ref('')
const unlockNickname = ref('')
const unlockReason = ref('')

// 打开解锁弹窗
const openUnlockModal = (avatar: string, nickname: string) => {
  unlockAvatar.value = avatar
  unlockNickname.value = nickname
  unlockReason.value = ''
  showUnlockModal.value = true
}

// 确认解锁
const onUnlockConfirm = () => {
  if (!unlockReason.value.trim()) {
    showToast('请填写申请理由')
    return
  }
  showUnlockModal.value = false
  showToast('申请已发送，等待对方同意')
}

// 打开私信弹窗
const openWhisperModal = (moment: Moment) => {
  selectedUser.value = {
    avatar: moment.userAvatar || '',
    nickname: moment.userName || '',
    meta: moment.userMeta
  }
  showWhisperModal.value = true
}

// 发送私信
const onWhisperSend = (content: string) => {
  showToast(`私信已发送: ${content}`)
  showWhisperModal.value = false
  remainingWhisperCount.value--
}

const onPublish = () => {
  router.push('/publish')
}

const onPublishSuccess = () => {
  showPublishModal.value = false
}

// ==================== 城市选择 ====================
const selectedCity = ref('上海')
const selectedProvince = ref('上海')
const myCities = ref(['上海'])
const showCitySelector = ref(false)
const showCityDropdown = ref(false)

// 点击页面其他地方关闭下拉菜单
const handlePageClick = () => {
  if (showCityDropdown.value) {
    showCityDropdown.value = false
  }
}

// 打开城市选择弹窗（CitySelector组件）
const openCityModal = () => {
  showCitySelector.value = true
}

// 打开城市下拉菜单
const openCityDropdown = () => {
  showCityDropdown.value = true
}

// 关闭城市下拉菜单
const closeCityDropdown = () => {
  showCityDropdown.value = false
}

// 从下拉菜单选择城市
const selectCityFromDropdown = (city: string) => {
  selectedCity.value = city
  closeCityDropdown()
}

// 城市选择确认（CitySelector组件）
const onCityConfirm = (data: { province: string; city: string }) => {
  selectedProvince.value = data.province
  if (!myCities.value.includes(data.city)) {
    myCities.value.push(data.city)
    showToast(`已添加 ${data.city}`)
  } else {
    showToast(`${data.city} 已在列表中`)
  }
  selectedCity.value = data.city
}

// 添加城市 - 打开城市选择弹窗
const addCity = () => {
  showCitySelector.value = true
}
</script>

<style scoped>
.community-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

/* 顶部导航 */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  background: white;
  position: relative;
}

.nav-tab {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  position: relative;
  padding: 8px 0;
}

.nav-tab.active {
  color: #333;
  font-weight: 700;
  font-size: 18px;
}

.nav-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: linear-gradient(135deg, #07c160, #10b981);
  border-radius: 2px;
}

.dropdown-icon {
  font-size: 8px;
  margin-left: 4px;
  cursor: pointer;
  transition: transform 0.2s;
}

.dropdown-icon.expanded {
  transform: rotate(180deg);
}

.message-btn {
  position: absolute;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.message-btn svg {
  width: 20px;
  height: 20px;
  color: #666;
}

/* 二级标签 */
.sub-tabs {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 12px;
  padding: 12px 16px;
  position: relative;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.sub-tabs::-webkit-scrollbar {
  display: none;
}

.sub-tab {
  flex-shrink: 0;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  background: white;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  position: relative;
}

.sub-tab.active {
  color: #fff;
  background: linear-gradient(135deg, #07c160, #10b981);
  border: 1px solid #07c160;
  font-weight: 600;
}

/* 城市标签样式 - 带优先角标 */
.sub-tab.city-tab {
  padding: 10px 24px;
  font-size: 15px;
  font-weight: 500;
  color: #333;
  background: white;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.sub-tab.city-tag::before {
  content: '优先';
  position: absolute;
  top: -1px;
  right: -1px;
  padding: 2px 8px;
  background: #07c160;
  color: white;
  font-size: 10px;
  border-radius: 0 16px 0 8px;
}

/* 添加标签样式 */
.sub-tab.add-tab {
  padding: 8px 16px;
  font-size: 18px;
  font-weight: 300;
  color: #999;
  background: white;
  border: 1px dashed #d0d0d0;
}

/* 我关注的人区域 */
.following-users-section {
  margin: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.section-title .count {
  color: #07c160;
  margin-left: 4px;
}

.section-header .arrow {
  font-size: 18px;
  color: #999;
}

.following-users-list {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.following-user-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  min-width: 64px;
}

.user-avatar-wrapper {
  position: relative;
  width: 56px;
  height: 56px;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f0f0f0;
}

.online-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #07c160;
  border-radius: 50%;
  border: 2px solid white;
}

.user-info {
  text-align: center;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.user-name {
  font-size: 12px;
  color: #666;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-tag {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.gender-icon {
  display: flex;
  align-items: center;
}

/* 找搭子邀请横幅 */
.partner-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px;
  padding: 16px;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 12px;
}

/* 诚意帖横幅 */
.sincere-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px;
  padding: 16px;
  background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
  border-radius: 12px;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.banner-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  background: white;
  overflow: hidden;
}

.banner-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.banner-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.banner-subtitle {
  font-size: 13px;
  color: #07c160;
}

.invite-btn {
  padding: 8px 16px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.invite-btn:hover {
  background: #06ad56;
}

/* 动态列表 */
.moments-list {
  padding: 8px;
}

/* 发布按钮 */
.publish-btn {
  position: fixed;
  right: 20px;
  bottom: 90px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #07c160;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.publish-btn:hover {
  transform: scale(1.05);
}

.plus-icon {
  font-weight: 300;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

/* 城市选择下拉菜单 - 从同城按钮下方弹出 */
.city-dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 300px;
  max-width: calc(100vw - 32px);
  margin-top: 4px;
  animation: dropdownFadeIn 0.2s ease;
}

@keyframes dropdownFadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.city-dropdown-body {
  padding: 12px 16px;
  max-height: 320px;
  overflow-y: auto;
}

.my-cities {
  margin-bottom: 16px;
}

.section-title {
  font-size: 13px;
  color: #999;
  margin-bottom: 10px;
}

.city-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.city-tag {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.city-tag.active {
  background: #fff;
  border-color: #07c160;
}

.city-name {
  font-size: 15px;
  color: #333;
  margin-right: 8px;
}

.priority-badge {
  padding: 2px 8px;
  background: #07c160;
  color: #fff;
  font-size: 11px;
  border-radius: 10px;
}

.city-tag.add-city {
  width: 48px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed #ddd;
  background: #fff;
}

.add-icon {
  font-size: 20px;
  color: #999;
}

.hot-cities .city-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.city-grid-item {
  padding: 8px 0;
  text-align: center;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 13px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.city-grid-item.active {
  background: #e8f5e9;
  color: #07c160;
  font-weight: 500;
}

/* 省份选择弹窗 */
.province-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.province-modal {
  background: #fff;
  width: 90%;
  max-width: 400px;
  border-radius: 16px;
  animation: modalFadeIn 0.25s ease;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.province-modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 20px;
  position: relative;
  border-bottom: 1px solid #f0f0f0;
}

.province-modal-header .modal-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.province-modal-header .close-btn {
  position: absolute;
  right: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
}

.province-modal-body {
  padding: 16px 20px;
  max-height: 60vh;
  overflow-y: auto;
}

.province-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.province-item {
  padding: 12px 8px;
  text-align: center;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.province-item:hover {
  background: #e8f5e9;
  color: #07c160;
}

.province-item.active {
  background: #e8f5e9;
  color: #07c160;
  font-weight: 500;
}

/* 城市选择弹窗 */
.city-select-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2001;
}

.city-select-modal {
  background: #fff;
  width: 90%;
  max-width: 400px;
  border-radius: 16px;
  animation: modalFadeIn 0.25s ease;
}

.city-select-modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 20px;
  position: relative;
  border-bottom: 1px solid #f0f0f0;
}

.city-select-modal-header .modal-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.city-select-modal-header .back-btn {
  position: absolute;
  left: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #666;
}

.city-select-modal-header .close-btn {
  position: absolute;
  right: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
}

.city-select-modal-body {
  padding: 16px 20px;
  max-height: 60vh;
  overflow-y: auto;
}

.current-province {
  font-size: 14px;
  color: #07c160;
  margin-bottom: 12px;
  font-weight: 500;
}

.city-grid-select {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.city-select-item {
  padding: 10px 4px;
  text-align: center;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.city-select-item:hover {
  background: #e8f5e9;
  color: #07c160;
}

.city-select-item.active {
  background: #e8f5e9;
  color: #07c160;
  font-weight: 500;
}

/* 解锁匿名身份弹窗 */
.unlock-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.unlock-modal {
  width: 280px;
  background: #fff;
  border-radius: 16px;
  padding: 32px 24px 24px;
  text-align: center;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.unlock-header {
  margin-bottom: 16px;
}

.unlock-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
}

.unlock-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.unlock-input-wrapper {
  margin-bottom: 16px;
}

.unlock-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  color: #333;
  resize: none;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.unlock-textarea::placeholder {
  color: #999;
}

.unlock-textarea:focus {
  border-color: #07c160;
}

.unlock-btn {
  width: 100%;
  padding: 12px 0;
  background: linear-gradient(135deg, #07c160, #10b981);
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.2s;
}

.unlock-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.3);
}

.unlock-refund {
  font-size: 12px;
  color: #999;
  text-align: center;
  line-height: 1.4;
}
</style>
