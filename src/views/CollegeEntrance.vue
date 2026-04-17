<template>
  <div class="college-entrance-section">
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
                <img :src="getAvatarUrl(posts[0])" class="featured-post-avatar" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ posts[0].author }}</div>
                  <div class="featured-post-meta">{{ posts[0].identity }}</div>
                </div>
                <span v-if="posts[0].isEssence" class="essence-badge">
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
                <img :src="getAvatarUrl(posts[1])" class="featured-post-avatar" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ posts[1].author }}</div>
                  <div class="featured-post-meta">{{ posts[1].identity }}</div>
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

        <!-- 更多推荐 - 垂直滚动卡片（从第3个帖子开始） -->
        <div v-if="posts.length > 2" class="more-posts-section">
          <div class="more-posts-list" ref="postsListRef">
            <div
              v-for="(post, index) in posts.slice(2)"
              :key="post.id"
              class="featured-post-card vertical"
              :class="`card-${(index % 4) + 1}`"
              @click="goToPostDetail(post)"
            >
              <!-- 头部信息 -->
              <div class="featured-post-header">
                <img :src="getAvatarUrl(post)" class="featured-post-avatar" />
                <div class="featured-post-user">
                  <div class="featured-post-name">{{ post.author }}</div>
                  <div class="featured-post-meta">{{ post.identity }}</div>
                </div>
                <span v-if="post.isEssence" class="essence-badge">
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

    <!-- WhisperModal 弹窗 -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="selectedUser"
      :remaining-count="1"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { collegePosts, type CollegePost } from '@/data/college-entrance'
import WhisperModal from '@/components/WhisperModal.vue'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

// 本地帖子数据（可修改状态）
const posts = ref<CollegePost[]>(collegePosts.map(post => ({
  ...post,
  isEssence: [1, 2].includes(post.id) // 为前两个帖子添加精华标记
})))

// 加载状态
const isLoading = ref(false)
const error = ref<string | null>(null)

// 模拟数据加载
const refetch = () => {
  isLoading.value = true
  error.value = null
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
}

// WhisperModal 状态
const showWhisperModal = ref(false)
const selectedUser = ref({
  avatar: '',
  nickname: '',
  meta: '',
})

// 获取头像URL
function getAvatarUrl(post: CollegePost): string {
  if (post.avatar) {
    return post.avatar
  }
  const color = post.avatarColor.replace('#', '')
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(post.avatarText)}&background=${color}&color=fff&size=100`
}

// 切换点赞
function onToggleLike(post: CollegePost) {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

// 关注用户
function onFollow(post: CollegePost) {
  post.isFollowing = true
}

// 更多操作
function onMore(post: CollegePost) {
  console.log('More options for post:', post.id)
}

// 跳转到帖子详情
function goToPostDetail(post: CollegePost) {
  router.push(`/post/${post.id}`)
}

// 发送私信
function onSendMessage(post: CollegePost) {
  const meta = []
  if (post.identity) meta.push(post.identity)
  if (post.school) meta.push(post.school)
  if (post.city) meta.push(post.city)

  selectedUser.value = {
    avatar: getAvatarUrl(post),
    nickname: post.author,
    meta: meta.join(' · '),
  }
  showWhisperModal.value = true
}

// 跳转到用户主页
function goToUserProfile(userId: number) {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

// 下拉刷新相关
const isPulling = ref(false)
const isRefreshing = ref(false)
const pullHeight = ref(0)
const pullRefreshText = ref('下拉刷新')
const startY = ref(0)
const contentAreaRef = ref<HTMLElement | null>(null)
const postsListRef = ref<HTMLElement | null>(null)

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

// 跳转到发布页面
const goToPublish = () => {
  router.push('/publish')
}

// 设置页面标题
onMounted(() => {
  appStore.setPageTitle('高考志愿')
})
</script>

<style scoped>
.college-entrance-section {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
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
  padding: 0 16px 16px;
}

.more-posts-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.featured-post-card.vertical {
  flex-shrink: 1;
  width: 100%;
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
