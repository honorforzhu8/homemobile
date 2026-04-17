<template>
  <div class="combined-section">
    <!-- 诚意帖横幅（仅诚意帖标签显示） -->
    <div v-if="activeTab === 'chengyi'" class="sincere-banner">
      <div class="banner-content">
        <div class="banner-icon">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="couple" />
        </div>
        <div class="banner-text">
          <div class="banner-title">一个真诚的交友邀请，应该是怎样的</div>
          <div class="banner-subtitle"># 我想交朋友，不是谈恋爱</div>
        </div>
      </div>
      <button class="invite-btn" @click="onShareSincere">去分享</button>
    </div>

    <!-- 诚意帖列表 -->
    <div v-if="activeTab === 'chengyi'" class="moments-list">
      <MomentCard
        v-for="(moment, index) in moments"
        :key="index"
        :moment="moment"
        @user-click="goToUserProfile"
        @follow="toggleFollow"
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

    <!-- 悦目帖子列表 -->
    <div v-else-if="activeTab === 'yueyu'" class="posts-list">
      <div
        v-for="post in posts"
        :key="post.id"
        class="post-item"
      >
        <!-- 用户头部信息 -->
        <div class="post-header">
          <img
            :src="post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`"
            class="user-avatar"
            :alt="post.author"
            @click="goToUserProfile(post.userId)"
          />
          <div class="user-info">
            <div class="user-name-row">
              <span class="user-name">{{ post.author }}</span>
              <span v-if="post.gender" class="gender-icon">
                <svg v-if="post.gender === 'female'" width="14" height="14" viewBox="0 0 24 24" fill="#ff6b9d">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                </svg>
                <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="#4a90d9">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                </svg>
              </span>
            </div>
            <div v-if="post.age || post.city" class="user-meta">
              <span v-if="post.age">{{ post.age }}岁</span>
              <span v-if="post.age && post.city"> · </span>
              <span v-if="post.city">{{ post.city }}</span>
            </div>
            <div class="user-tags">
              <span v-if="post.occupation" class="tag">{{ post.occupation }}</span>
              <span v-if="post.school" class="tag">{{ post.school }}</span>
            </div>
          </div>
          <div class="header-actions">
            <button
              v-if="!post.isFollowing"
              class="follow-btn"
              @click="onFollowYueyu(post)"
            >
              关注
            </button>
            <button class="more-btn" @click="onMoreYueyu(post)">⋮</button>
          </div>
        </div>

        <!-- 帖子内容 -->
        <div class="post-content-area" @click="goToPostDetail(post)">
          <!-- 标题 -->
          <div class="post-title">{{ post.title }}</div>
          
          <!-- 内容 -->
          <div class="content-text-wrapper">
            <p class="content-text" :class="{ 'line-clamp': !post.isExpanded && isLongContent(post.content) }">
              {{ post.content }}
            </p>
            <button 
              v-if="isLongContent(post.content)" 
              class="expand-btn" 
              @click.stop="toggleExpand(post)"
            >
              {{ post.isExpanded ? '收起' : '... 全部' }}
            </button>
          </div>
        </div>

        <!-- 互动按钮 -->
        <div class="post-actions">
          <!-- 左侧：yo 私信 -->
          <div class="action-left">
            <button class="yo-message-btn" @click="openWhisperModal(post)">
              <span class="yo-icon">yo</span>
              <span class="message-text">私信</span>
            </button>
          </div>
          <!-- 右侧：评论和点赞 -->
          <div class="action-right">
            <button class="action-btn comment-circle-btn" @click="goToPostDetail(post)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              <span class="action-count">{{ post.comments }}</span>
            </button>
            <button class="action-btn like-circle-btn" :class="{ liked: post.liked }" @click="onToggleLikeYueyu(post)">
              <div class="circle-icon small">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                </svg>
              </div>
              <span class="action-count">{{ post.likes }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 发布按钮（仅诚意帖标签显示） -->
    <button v-if="activeTab === 'chengyi'" class="publish-btn" @click="onPublish">
      <span class="plus-icon">+</span>
    </button>

    <!-- 更多操作弹窗 -->
    <MoreModal
      :visible="showMoreModal"
      :moment="selectedMoment"
      @close="closeMoreModal"
      @share="onShare"
      @follow="onFollowFromModal"
      @hide="onHideMoment"
      @report="onReport"
    />

    <!-- Yo弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showYoModal"
      :user="currentYoUser"
      :remaining-count="remainingYoCount"
      @send="submitYo"
    />

    <!-- 发布弹窗 -->
    <PublishModal
      :visible="showPublishModal"
      @close="closePublishModal"
      @submit="submitPublish"
      @remove-image="removePublishImage"
      @select-topic="togglePublishTopic"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import MomentCard from '@/components/MomentCard.vue'
import MoreModal from '@/components/MoreModal.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import PublishModal from '@/components/PublishModal.vue'
import {
  globalData,
  initData,
  fetchChengyiPosts,
  toggleChengyiLike,
  toggleChengyiFollow,
  togglePostLike,
  type ChengyiPost,
  type Post
} from '@/services/dataService'
import { useUserDetail } from '@/services/userService'

const props = defineProps<{
  activeTab?: 'chengyi' | 'yueyu'
}>()

const emit = defineEmits<{
  toast: [msg: string]
}>()

const router = useRouter()
const activeTab = computed(() => props.activeTab || 'chengyi')

const showToast = (msg: string) => {
  emit('toast', msg)
}

// 初始化数据
onMounted(async () => {
  initData()
  if (activeTab.value === 'yueyu') {
    await preloadUserDetails()
  }
})

// 诚意帖相关数据和方法
// ==================== 诚意帖数据 ====================
// 从全局数据获取诚意帖列表
const moments = computed(() => globalData.chengyiPosts)

// 悦目帖子相关数据和方法
// ==================== 悦目帖子数据 ====================
// 用户详细信息映射
const userDetailMap = ref<Map<number, any>>(new Map())

// 从全局数据获取帖子并补充用户详细信息
const posts = computed(() => {
  const postList = globalData.posts

  // 补充每个帖子的用户信息
  return postList.map(post => {
    const userDetail = userDetailMap.value.get(post.userId)

    // 如果有用户详情，补充数据
    if (userDetail) {
      return {
        ...post,
        gender: userDetail.gender,
        age: userDetail.age,
        city: userDetail.city,
        occupation: userDetail.occupation,
        school: userDetail.school,
      }
    }

    return post
  })
})

// 预加载用户详细信息
async function preloadUserDetails() {
  const postList = globalData.posts
  const userIds = [...new Set(postList.map(post => post.userId))]

  userIds.forEach(userId => {
    const query = useUserDetail(userId)
    // 监听查询结果变化
    watch(() => query.data.value, (data) => {
      if (data) {
        userDetailMap.value.set(userId, data)
      }
    })
  })
}

// ==================== 弹窗状态 ====================
// 诚意帖相关弹窗
const showMoreModal = ref(false)
const selectedMoment = ref<ChengyiPost | null>(null)
const showYoModal = ref(false)
const currentYoUser = ref<{ avatar: string; nickname: string; meta?: string } | null>(null)
const remainingYoCount = ref(1)
const showPublishModal = ref(false)

// ==================== 诚意帖事件处理 ====================
const goToUserProfile = (userId: number) => {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

const toggleFollow = async (moment: ChengyiPost) => {
  await toggleChengyiFollow(moment.userId)
  showToast(moment.isFollowing ? '关注成功' : '已取消关注')
}

const onMore = (moment: ChengyiPost) => {
  selectedMoment.value = moment
  showMoreModal.value = true
}

const closeMoreModal = () => {
  showMoreModal.value = false
  selectedMoment.value = null
}

const onShare = () => {
  showToast('分享动态')
  closeMoreModal()
}

const onFollowFromModal = async () => {
  if (selectedMoment.value) {
    await toggleChengyiFollow(selectedMoment.value.userId)
    showToast(selectedMoment.value.isFollowing ? '关注成功' : '已取消关注')
  }
  closeMoreModal()
}

const onHideMoment = () => {
  showToast('已屏蔽该用户动态')
  closeMoreModal()
}

const onReport = () => {
  showToast('举报已提交')
  closeMoreModal()
}

const onYo = (moment: ChengyiPost) => {
  currentYoUser.value = {
    avatar: moment.avatar,
    nickname: moment.nickname,
    meta: moment.meta,
  }
  showYoModal.value = true
}

const submitYo = (text: string) => {
  showToast(`已向 ${currentYoUser.value?.nickname} 发送: ${text}`)
  showYoModal.value = false
  currentYoUser.value = null
  remainingYoCount.value--
}

// 私信相关处理 - 使用WhisperModal
const onMessageUser = (moment: ChengyiPost) => {
  currentYoUser.value = {
    avatar: moment.avatar,
    nickname: moment.nickname,
    meta: moment.meta,
  }
  showYoModal.value = true
}

const onComment = (moment: ChengyiPost) => {
  router.push(`/post/${moment.id}`)
}

const onToggleLike = async (moment: ChengyiPost) => {
  const wasLiked = moment.isLiked
  await toggleChengyiLike(moment.id)
  showToast(!wasLiked ? '点赞成功' : '取消点赞')
}

const previewImage = (images: string[], index: number) => {
  showToast(`预览图片 ${index + 1}/${images.length}`)
}

const onTopicClick = (topic: { name: string } | number) => {
  if (typeof topic === 'number') {
    router.push(`/topic/${topic}`)
  } else {
    showToast(`查看话题: ${topic.name}`)
  }
}

const onActivity = (activity: { name: string }) => {
  showToast(`查看活动: ${activity.name}`)
}

const onPostSame = () => {
  showToast('发布同款')
}

const onShareSincere = () => {
  // 跳转到微信分享页面
  router.push('/wechat-share')
}

// ==================== 发布相关 ====================
const onPublish = () => {
  router.push('/publish')
}

const closePublishModal = () => {
  showPublishModal.value = false
}

const togglePublishTopic = (topic: string) => {
  console.log('Selected topic:', topic)
}

const removePublishImage = (index: number) => {
  console.log('Remove image:', index)
}

const submitPublish = (data: { content: string; images: string[]; topic: string }) => {
  // 创建新诚意贴
  const newPost: ChengyiPost = {
    id: Date.now(),
    userId: Date.now(),
    name: globalData.currentUser.nickname,
    avatar: globalData.currentUser.avatar,
    gender: 'male',
    isFollowing: false,
    meta: '刚刚发布',
    content: data.content,
    images: data.images,
    comments: 0,
    likes: 0,
    isLiked: false,
    isExpanded: false,
    activeStatus: '刚刚发布',
    topic: data.topic ? { name: data.topic } : undefined,
  }
  globalData.chengyiPosts.unshift(newPost)
  showPublishModal.value = false
  showToast('发布成功')
}

// ==================== 悦目帖子事件处理 ====================
async function onToggleLikeYueyu(post: Post) {
  await togglePostLike(post.id)
}

// 关注用户
function onFollowYueyu(post: Post) {
  post.isFollowing = true
}

// 更多操作
function onMoreYueyu(post: Post) {
  console.log('More options for post:', post.id)
}

// 跳转到帖子详情
function goToPostDetail(post: Post) {
  router.push(`/post/${post.id}`)
}

// 打开私信弹窗
function openWhisperModal(post: Post) {
  const meta = []
  if (post.age) meta.push(`${post.age}岁`)
  if (post.city) meta.push(post.city)
  if (post.occupation) meta.push(post.occupation)
  if (post.school) meta.push(post.school)

  currentYoUser.value = {
    avatar: post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`,
    nickname: post.author,
    meta: meta.join(' · '),
  }
  showYoModal.value = true
}

// 判断内容是否过长
const isLongContent = (content: string): boolean => {
  return content.length > 100 || content.split('\n').length > 4
}

// 切换展开/收起
const toggleExpand = (post: Post) => {
  post.isExpanded = !post.isExpanded
}
</script>

<style scoped>
/* 诚意帖样式 */
.combined-section {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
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

/* 悦目帖子样式 */
.combined-section.yueyu-active {
  padding: 12px 16px;
  background: #fff;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.post-item {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #f0f0f0;
}

/* 用户头部信息 */
.post-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.gender-icon {
  display: flex;
  align-items: center;
}

.user-meta {
  font-size: 13px;
  color: #666;
}

.user-tags {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-tags .tag {
  font-size: 12px;
  color: #999;
  background: #f5f5f5;
  padding: 2px 8px;
  border-radius: 4px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.follow-btn {
  padding: 6px 16px;
  border-radius: 16px;
  border: 1px solid #07c160;
  background: white;
  color: #07c160;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.follow-btn:hover {
  background: #f0fff0;
}

.more-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #999;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 帖子内容 */
.post-content-area {
  cursor: pointer;
}

.post-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  line-height: 1.4;
}

.content-text-wrapper {
  margin-bottom: 12px;
}

.content-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}

.content-text.line-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.expand-btn {
  background: none;
  border: none;
  color: #576b95;
  font-size: 13px;
  cursor: pointer;
  padding: 4px 0;
  margin-top: 4px;
}

/* 互动按钮 */
.post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5;
}

/* 左侧：yo 私信 */
.action-left {
  display: flex;
  align-items: center;
}

.yo-message-btn {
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

.yo-message-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

.yo-icon {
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

.message-text {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 4px;
}

/* 右侧：评论和点赞 */
.action-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.comment-circle-btn,
.like-circle-btn {
  color: #999;
}

.comment-circle-btn:hover,
.like-circle-btn:hover {
  background: rgba(153, 153, 153, 0.1);
}

/* 点赞状态 - 保持原有的粉色 */
.action-btn.liked {
  color: #ff6b9d;
}

.circle-icon {
  width: 24px;
  height: 24px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.circle-icon svg {
  stroke: currentColor;
}

.action-count {
  font-size: 12px;
  font-weight: 500;
}

/* 点赞状态 */
.action-btn.liked {
  color: #ff6b9d;
}

.action-btn.liked .circle-icon {
  border-color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
}

.action-btn:active .circle-icon {
  transform: scale(0.95);
}
</style>