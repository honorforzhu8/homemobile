<template>
  <div class="career-choice-section">
    <!-- 分类菜单栏 - 横向滑动 -->
    <div class="menu-container">
      <div class="menu-scroll">
        <div
          v-for="item in categories"
          :key="item.key"
          class="menu-item"
          :class="{ active: activeCategory === item.key }"
          @click="handleCategoryClick(item.key)"
        >
          {{ item.label }}
        </div>
      </div>
    </div>

    <!-- 内容区域 - 可滚动 -->
    <div class="content-area" ref="contentAreaRef">
      <!-- 加载状态 -->
      <div v-if="isLoading" class="loading-container">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error" class="error-container">
        <p>加载失败，请重试</p>
        <button class="retry-btn" @click="refetch">重新加载</button>
      </div>

      <template v-else>
        <!-- 精选帖子 - 横向滑动（显示前2个帖子） -->
        <div v-if="posts.length > 0" class="featured-post-container">
          <div class="featured-post-scroll">
            <!-- 第一个精选卡片 -->
            <div class="featured-post-card" @click="goToPostDetail(posts[0])">
              <!-- 头部信息 -->
              <div class="featured-post-header">
                <img :src="getAvatarUrl(posts[0])" class="featured-post-avatar clickable" @click.stop="goToUserProfile(posts[0].userId)" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ posts[0].author }}</div>
                  <div class="featured-post-meta">{{ posts[0].occupation }}</div>
                </div>
                <span v-if="posts[0].isEssence === true" class="essence-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  精华
                </span>
              </div>
              <!-- 标题和内容 -->
              <div class="featured-post-title">{{ posts[0].title }}</div>
              <div class="featured-post-content">{{ posts[0].content }}</div>
              <!-- 底部操作 -->
              <div class="featured-post-actions">
                <button class="featured-post-btn" @click.stop="onSendMessage(posts[0])">
                  <span class="yo-icon-small">yo</span>
                  私信
                </button>
                <div class="featured-post-stats">
                  <span class="stat-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    {{ posts[0].comments }}
                  </span>
                  <span class="stat-item">
                    <div class="circle-icon small" :class="{ liked: posts[0].liked }">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    {{ posts[0].likes }}
                  </span>
                </div>
              </div>
            </div>
            <!-- 第二个精选卡片 -->
            <div v-if="posts.length > 1" class="featured-post-card card-2" @click="goToPostDetail(posts[1])">
              <!-- 头部信息 -->
              <div class="featured-post-header">
                <img :src="getAvatarUrl(posts[1])" class="featured-post-avatar clickable" @click.stop="goToUserProfile(posts[1].userId)" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ posts[1].author }}</div>
                  <div class="featured-post-meta">{{ posts[1].occupation }}</div>
                </div>
                <span v-if="posts[1].isEssence" class="essence-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  精华
                </span>
              </div>
              <!-- 标题和内容 -->
              <div class="featured-post-title">{{ posts[1].title }}</div>
              <div class="featured-post-content">{{ posts[1].content }}</div>
              <!-- 底部操作 -->
              <div class="featured-post-actions">
                <button class="featured-post-btn" @click.stop="onSendMessage(posts[1])">
                  <span class="yo-icon-small">yo</span>
                  私信
                </button>
                <div class="featured-post-stats">
                  <span class="stat-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    {{ posts[1].comments }}
                  </span>
                  <span class="stat-item">
                    <div class="circle-icon small" :class="{ liked: posts[1].liked }">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    {{ posts[1].likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 下拉刷新提示 -->
        <div class="pull-refresh-indicator" :class="{ 'pulling': isPulling, 'refreshing': isRefreshing }" :style="{ height: pullHeight + 'px' }">
          <div class="pull-refresh-content">
            <div class="pull-refresh-spinner" v-if="isRefreshing"></div>
            <span class="pull-refresh-text">{{ pullRefreshText }}</span>
          </div>
        </div>

        <!-- 更多推荐 - 横向滑动卡片（从第3个帖子开始） -->
        <div v-if="posts.length > 2" class="more-posts-section">
          <div class="more-posts-scroll" ref="postsListRef"
               @touchstart="onTouchStart"
               @touchmove="onTouchMove"
               @touchend="onTouchEnd">
            <div
              v-for="(post, index) in posts.slice(2)"
              :key="post.id"
              class="featured-post-card"
              :class="`card-${(index % 4) + 1}`"
              @click="goToPostDetail(post)"
            >
              <!-- 头部信息 -->
              <div class="featured-post-header">
                <img :src="getAvatarUrl(post)" class="featured-post-avatar clickable" @click.stop="goToUserProfile(post.userId)" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ post.author }}</div>
                  <div class="featured-post-meta">{{ post.occupation }}</div>
                </div>
                <span v-if="post.isEssence && post.id !== 3003" class="essence-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  精华
                </span>
              </div>
              <!-- 标题和内容 -->
              <div class="featured-post-title">{{ post.title }}</div>
              <div class="featured-post-content">{{ post.content }}</div>
              <!-- 底部操作 -->
              <div class="featured-post-actions">
                <button class="featured-post-btn" @click.stop="onSendMessage(post)">
                  <span class="yo-icon-small">yo</span>
                  私信
                </button>
                <div class="featured-post-stats">
                  <span class="stat-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    {{ post.comments }}
                  </span>
                  <span class="stat-item">
                    <div class="circle-icon small" :class="{ liked: post.liked }">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    {{ post.likes }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      <!-- 空状态 -->
      <div v-if="posts.length === 0" class="empty-state">
        <p>暂无帖子</p>
      </div>
      </template>
    </div>

    <!-- 发布按钮 -->
    <button class="publish-btn-fixed" @click="goToPublish">
      <span class="plus-icon">+</span>
    </button>

    <!-- 私信弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="selectedUser"
      :remaining-count="remainingWhisperCount"
      placeholder="发条消息给TA吧～"
      @send="onWhisperSend"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCareerPosts, useToggleCareerLike, useToggleCareerFollow, careerCategories, type CareerPost, type CareerUserInfo, fetchCareerUserDetail } from '@/api/careerPost'
import { useAppStore } from '@/stores/app'
import WhisperModal from '@/components/WhisperModal.vue'

const router = useRouter()
const appStore = useAppStore()

// 分类
const categories = [...careerCategories]
const activeCategory = ref<string>('freshman')
console.log('Initial active category:', activeCategory.value)

// Vue Query - 根据分类获取数据
const { data: postsData, isLoading, error, refetch } = useCareerPosts(activeCategory)
const posts = computed(() => postsData.value || [])

// 用户信息缓存
const userInfoCache = ref<Record<number, CareerUserInfo>>({})

// 获取用户完整信息
function getUserInfo(userId: number): CareerUserInfo | undefined {
  if (userInfoCache.value[userId]) {
    return userInfoCache.value[userId]
  }
  // 模拟获取用户信息（实际应通过 API 获取）
  const mockUsers: Record<number, CareerUserInfo> = {
    101: { id: 101, avatar: '', avatarText: '李', avatarColor: '#4A90D9', nickname: '求职导师李老师', gender: 'male', age: 35, city: '北京', occupation: '职业规划专家', school: '中国人民大学', bio: '专注大学生就业指导', followers: 5678, following: 234, posts: 45, isFollowing: false, isVerified: true, verifiedType: '职业规划师', completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    102: { id: 102, avatar: '', avatarText: '王', avatarColor: '#67C23A', nickname: '校招专家王老师', gender: 'female', age: 38, city: '上海', occupation: '高校就业指导', school: '复旦大学', bio: '高校就业指导中心老师', followers: 3456, following: 189, posts: 38, isFollowing: true, isVerified: true, verifiedType: '教育专家', completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    103: { id: 103, avatar: '', avatarText: '张', avatarColor: '#E6A23C', nickname: 'HR总监张女士', gender: 'female', age: 42, city: '深圳', occupation: '资深人力资源', followers: 4567, following: 156, posts: 28, isFollowing: false, isVerified: true, verifiedType: 'HR总监', completeness: { total: 86, avatar: true, gender: true, age: true, city: true, occupation: true, school: false, bio: false } },
    104: { id: 104, avatar: '', avatarText: '陈', avatarColor: '#F56C6C', nickname: '职业规划师陈老师', gender: 'male', age: 40, city: '广州', occupation: '职业发展顾问', followers: 2345, following: 98, posts: 52, isFollowing: true, isVerified: true, verifiedType: '职业规划师', completeness: { total: 86, avatar: true, gender: true, age: true, city: true, occupation: true, school: false, bio: false } },
    105: { id: 105, avatar: '', avatarText: '李', avatarColor: '#909399', nickname: '公考培训李老师', gender: 'male', age: 36, city: '北京', occupation: '公务员考试专家', school: '北京大学', bio: '公务员考试资深培训师', followers: 6789, following: 345, posts: 89, isFollowing: false, isVerified: true, verifiedType: '公考专家', completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    106: { id: 106, avatar: '', avatarText: '王', avatarColor: '#8E44AD', nickname: '创业者王总', gender: 'male', age: 45, city: '杭州', occupation: '连续创业者', school: '浙江大学', bio: '连续创业者', followers: 8901, following: 456, posts: 67, isFollowing: false, isVerified: false, completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    107: { id: 107, avatar: '', avatarText: '张', avatarColor: '#1E88E5', nickname: '国企HR张女士', gender: 'female', age: 40, city: '北京', occupation: '人力资源总监', school: '对外经贸大学', bio: '10年国企人力资源管理经验', followers: 3456, following: 234, posts: 34, isFollowing: false, isVerified: true, verifiedType: 'HR总监', completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    108: { id: 108, avatar: '', avatarText: '赵', avatarColor: '#43A047', nickname: '企业管理专家赵老师', gender: 'male', age: 48, city: '上海', occupation: '企业研究学者', school: '上海交通大学', bio: '专注企业管理和组织行为研究', followers: 4567, following: 189, posts: 56, isFollowing: true, isVerified: true, verifiedType: '学者', completeness: { total: 100, avatar: true, gender: true, age: true, city: true, occupation: true, school: true, bio: true } },
    109: { id: 109, avatar: '', avatarText: '刘', avatarColor: '#FB8C00', nickname: '考试辅导刘老师', gender: 'male', age: 37, city: '南京', occupation: '国企考试培训', followers: 5678, following: 278, posts: 78, isFollowing: false, isVerified: true, verifiedType: '考试培训', completeness: { total: 86, avatar: true, gender: true, age: true, city: true, occupation: true, school: false, bio: false } },
  }
  userInfoCache.value = mockUsers
  return mockUsers[userId]
}

// 获取用户信息完善度
function getCompleteness(userId: number): number {
  const user = getUserInfo(userId)
  return user?.completeness?.total || 0
}

// 获取完善度标签颜色
function getCompletenessColor(total: number): string {
  if (total >= 80) return '#07c160' // 绿色 - 完善
  if (total >= 50) return '#ff9500' // 橙色 - 一般
  return '#ff3b30' // 红色 - 不完善
}

// 获取完善度描述
function getCompletenessText(total: number): string {
  if (total >= 100) return '已完善'
  if (total >= 80) return '基本完善'
  if (total >= 50) return '待完善'
  return '信息不足'
}

// 获取头像URL
function getAvatarUrl(post: CareerPost): string {
  // 优先使用帖子数据中的头像
  if (post.avatar) {
    return post.avatar
  }
  // 其次使用用户数据中的头像
  const user = getUserInfo(post.userId)
  if (user?.avatar) {
    return user.avatar
  }
  // 都没有则使用默认生成
  const color = (user?.avatarColor || post.avatarColor).replace('#', '')
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.avatarText || post.avatarText)}&background=${color}&color=fff&size=100`
}

// 处理分类切换
function handleCategoryClick(key: string) {
  activeCategory.value = key
  console.log('Category changed to:', key)
}

// 点赞
const likeMutation = useToggleCareerLike()
function onToggleLike(post: CareerPost) {
  // 本地乐观更新
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
  
  likeMutation.mutate(post.id, {
    onError: () => {
      // 回滚
      post.liked = !post.liked
      post.likes += post.liked ? 1 : -1
    }
  })
}

// 关注用户
const followMutation = useToggleCareerFollow()
function onFollow(post: CareerPost) {
  followMutation.mutate({ userId: post.userId, isFollowing: post.isFollowing || false })
  post.isFollowing = true
}

// 更多操作
function onMore(post: CareerPost) {
  console.log('More options for post:', post.id)
}

// 跳转到帖子详情
function goToPostDetail(post: CareerPost) {
  router.push(`/career/post/${post.id}`)
}

// 发送私信 - 弹窗模式
const showWhisperModal = ref(false)
const remainingWhisperCount = ref(1)
const selectedUser = ref<{ avatar: string; nickname: string; meta?: string } | null>(null)

function onSendMessage(post: CareerPost) {
  const user = getUserInfo(post.userId)
  selectedUser.value = {
    avatar: getAvatarUrl(post),
    nickname: post.author || user?.nickname || '',
    meta: post.occupation || user?.occupation || '',
  }
  showWhisperModal.value = true
}

function onWhisperSend(content: string) {
  showToast(`私信已发送: ${content}`)
  showWhisperModal.value = false
  remainingWhisperCount.value--
}

// 跳转到用户主页（择业用户专用）
function goToUserProfile(userId: number) {
  router.push(`/career/user/${userId}`)
}

// 下拉刷新相关
const isPulling = ref(false)
const isRefreshing = ref(false)
const pullHeight = ref(0)
const pullRefreshText = ref('下拉刷新')
const startY = ref(0)
const contentAreaRef = ref<HTMLElement | null>(null)

// 下拉刷新 - 触摸开始
function onTouchStart(e: TouchEvent) {
  const scrollTop = contentAreaRef.value?.scrollTop || 0
  if (scrollTop === 0) {
    startY.value = e.touches[0].clientY
    isPulling.value = true
  }
}

// 下拉刷新 - 触摸移动
function onTouchMove(e: TouchEvent) {
  if (!isPulling.value || isRefreshing.value) return
  
  const scrollTop = contentAreaRef.value?.scrollTop || 0
  if (scrollTop > 0) {
    isPulling.value = false
    pullHeight.value = 0
    return
  }
  
  const deltaY = e.touches[0].clientY - startY.value
  if (deltaY > 0) {
    e.preventDefault()
    pullHeight.value = Math.min(deltaY * 0.5, 80)
    pullRefreshText.value = pullHeight.value >= 60 ? '释放刷新' : '下拉刷新'
  }
}

// 下拉刷新 - 触摸结束
function onTouchEnd() {
  if (!isPulling.value) return
  
  if (pullHeight.value >= 60) {
    isRefreshing.value = true
    pullRefreshText.value = '刷新中...'
    pullHeight.value = 60
    
    // 执行刷新
    setTimeout(() => {
      refetch()
      isRefreshing.value = false
      isPulling.value = false
      pullHeight.value = 0
      pullRefreshText.value = '下拉刷新'
    }, 1500)
  } else {
    isPulling.value = false
    pullHeight.value = 0
  }
}

// 跳转到编辑个人资料
function goToEditProfile() {
  router.push('/profile-edit')
}

// 跳转到发布页面
const goToPublish = () => {
  router.push('/publish?type=career')
}

// 设置页面标题
onMounted(() => {
  appStore.setPageTitle('择业')
})
</script>

<style scoped>
.career-choice-section {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

/* 分类菜单栏 - 固定在顶部，横向滑动 */
.menu-container {
  flex-shrink: 0;
  padding: 12px 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  background: #f8f9fa;
  border-bottom: 1px solid #f0f0f0;
}

.menu-container::-webkit-scrollbar {
  display: none;
}

.menu-scroll {
  display: flex;
  gap: 10px;
  padding: 4px 16px;
}

.menu-item {
  padding: 8px 16px;
  background-color: #f5f5f7;
  border-radius: 16px;
  font-size: 14px;
  color: #6e6e73;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
  border: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.menu-item:hover {
  background-color: #e5e5ea;
}

.menu-item.active {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

/* 内容区域 - 可滚动 */
.content-area {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 80px;
}

/* 精选帖子 - 横向滑动容器 */
.featured-post-container {
  padding: 16px 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.featured-post-container::-webkit-scrollbar {
  display: none;
}

.featured-post-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px;
}

.featured-post-card {
  flex-shrink: 0;
  width: 320px;
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  color: #1a1a1a;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

/* 第二张卡片 */
.featured-post-card.card-2 {
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.featured-post-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.featured-post-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid #f0f0f0;
}

.featured-post-avatar.clickable {
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.featured-post-avatar.clickable:active {
  opacity: 0.7;
}

.featured-post-user {
  flex: 1;
}

.featured-post-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
  color: #1a1a1a;
}

.featured-post-meta {
  font-size: 12px;
  color: #666;
}

.featured-post-title {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 12px;
  line-height: 1.4;
  color: #1a1a1a;
}

.featured-post-content {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.featured-post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.featured-post-btn {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 4px 10px 4px 4px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.featured-post-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

.featured-post-stats {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #666;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* 圆形点赞图标 */
.circle-icon {
  width: 24px;
  height: 24px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.circle-icon.small {
  width: 18px;
  height: 18px;
}

.circle-icon.liked {
  border-color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
  color: #ff6b9d;
}

.essence-badge {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px 8px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  color: white;
}

.yo-icon-small {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 9px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.featured-post-btn .message-text {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 4px;
}

/* 加载状态 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #999;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f0f0f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 错误状态 */
.error-container {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.retry-btn {
  margin-top: 16px;
  padding: 10px 24px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 下拉刷新指示器 */
.pull-refresh-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: height 0.2s ease;
}

.pull-refresh-content {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #999;
  font-size: 14px;
}

.pull-refresh-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #f0f0f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* 更多推荐区域 */
.more-posts-section {
  margin-top: 8px;
}



.more-posts-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px 16px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.more-posts-scroll::-webkit-scrollbar {
  display: none;
}



/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 15px;
}

/* 发布按钮 */
.publish-btn-fixed {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border: none;
  box-shadow: 0 4px 16px rgba(59, 130, 246, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
}

.publish-btn-fixed:active {
  transform: scale(0.95);
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
}

.publish-btn-fixed .plus-icon {
  font-size: 32px;
  color: white;
  font-weight: 300;
  line-height: 1;
}
</style>
