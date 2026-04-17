<template>
  <div class="share-values-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="page-title">分享三观</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 话题头部 -->
    <div class="topic-header">
      <div class="topic-bg">
        <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=400&fit=crop" alt="topic background" />
        <div class="topic-overlay"></div>
        <div class="topic-info">
          <div class="topic-title-row">
            <span class="topic-tag">#</span>
            <h2 class="topic-name">今天起，用三观交朋友</h2>
            <span class="topic-new">NEW</span>
          </div>
          <div class="topic-stats">
            <span>293.9万 浏览</span>
            <span class="divider">|</span>
            <span>8.4万 参与</span>
          </div>
        </div>
      </div>
      <div class="topic-desc">
        <p>用看待世界的态度，找到同频的人。从一件小事、一个选择，聊出魂韵的共鸣。今天起，用三观吸引那个对的人，让相遇不只是看脸，更是看懂彼此。</p>
      </div>
    </div>

    <!-- 标签切换 -->
    <div class="tab-section">
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'hot' }"
        @click="activeTab = 'hot'"
      >
        热门
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'local' }"
        @click="activeTab = 'local'"
      >
        同城
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'latest' }"
        @click="activeTab = 'latest'"
      >
        最新
      </div>
    </div>

    <!-- 帖子列表 -->
    <div class="post-list">
      <div v-for="post in filteredPosts" :key="post.id" class="post-item">
        <!-- 用户信息 -->
        <div class="user-header">
          <img :src="post.avatar" class="user-avatar" :alt="post.nickname" @click="goToUserProfile(post)" />
          <div class="user-info" @click="goToUserProfile(post)">
            <div class="user-name-row">
              <span class="nickname">{{ post.nickname }}</span>
              <span v-if="post.verified" class="verified-icon">♀</span>
            </div>
            <div class="user-meta">{{ post.meta }}</div>
          </div>
          <button class="follow-btn" @click="toggleFollow(post)">
            {{ post.isFollowing ? '已关注' : '关注' }}
          </button>
        </div>

        <!-- 帖子内容 -->
        <div class="post-content" @click="goToPostDetail(post)">
          <p class="post-text">{{ post.content }}</p>
          <div v-if="post.images && post.images.length > 0" class="post-images">
            <img 
              v-for="(img, idx) in post.images.slice(0, 3)" 
              :key="idx" 
              :src="img" 
              class="post-image"
              @click.stop
            />
          </div>
        </div>

        <!-- 话题标签 -->
        <div class="topic-tag-row" @click="goToTopic">
          <span class="tag-icon">#</span>
          <span class="tag-text">今天起，用三观交朋友</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>

        <!-- 点赞用户列表 -->
        <div v-if="post.likes > 0" class="likes-section">
          <div v-if="post.likeUsers && post.likeUsers.length > 0" class="like-avatars">
            <img v-for="(user, index) in post.likeUsers.slice(0, 2)" :key="index" :src="user.avatar" class="like-avatar" />
          </div>
          <span class="like-text">等 {{ post.likes }} 人赞过</span>
        </div>

        <!-- 底部操作 -->
        <div class="post-actions">
          <YoMessageBtnGroup @message="() => onMessageClick(post)" />
          <button class="action-btn" @click="goToPostDetail(post)" style="color: #e8a020;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e8a020" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            <span>{{ post.comments }}</span>
          </button>
          <div class="action-stats">
            <button class="action-btn" @click="toggleLike(post)">
              <svg width="18" height="18" viewBox="0 0 24 24" :fill="post.isLiked ? '#FF6B6B' : 'none'" :stroke="post.isLiked ? '#FF6B6B' : 'currentColor'" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span>{{ post.likes }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 悬浮发布按钮 -->
    <div class="fab-button" @click="goToPublish">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      <span>参与话题</span>
    </div>

    <!-- 评论弹窗 -->
    <Transition name="fade">
      <div v-if="showCommentModal" class="comment-modal-overlay" @click="closeCommentModal">
        <Transition name="slide-up">
          <div v-if="showCommentModal" class="comment-modal" @click.stop>
            <!-- 弹窗头部 -->
            <div class="comment-modal-header">
              <span class="comment-count">{{ currentComments.length }}条评论</span>
              <button class="comment-close-btn" @click="closeCommentModal">✕</button>
            </div>

            <!-- 原动态简要 -->
            <div v-if="currentCommentPost" class="comment-moment-preview">
              <img :src="currentCommentPost.avatar" class="preview-avatar" />
              <div class="preview-content">
                <div class="preview-name">{{ currentCommentPost.nickname }}</div>
                <div class="preview-text">{{ currentCommentPost.content.slice(0, 50) }}{{ currentCommentPost.content.length > 50 ? '...' : '' }}</div>
              </div>
            </div>

            <!-- 评论标题 -->
            <div class="comments-header">
              <span class="comments-title">评论 {{ currentComments.length }}</span>
            </div>

            <!-- 评论列表 -->
            <div class="comment-list">
              <div v-if="currentComments.length === 0" class="comment-empty">
                <div class="empty-icon">💬</div>
                <div class="empty-text">暂无评论，快来抢沙发吧~</div>
              </div>
              <div v-for="comment in currentComments" :key="comment.id" class="comment-item">
                <img :src="comment.avatar" class="comment-avatar" />
                <div class="comment-content">
                  <div class="comment-header-row">
                    <div class="comment-user-info">
                      <span class="comment-name">{{ comment.nickname }}</span>
                    </div>
                  </div>
                  <div class="comment-text">{{ comment.content }}</div>
                  <div class="comment-meta">
                    <span class="comment-time">{{ comment.time }}</span>
                    <button class="comment-like" :class="{ liked: comment.isLiked }" @click="toggleCommentLike(comment)">
                      <svg width="14" height="14" viewBox="0 0 24 24" :fill="comment.isLiked ? '#ff6b6b' : 'none'" :stroke="comment.isLiked ? '#ff6b6b' : '#999'" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 表情选择器 -->
            <div v-if="showEmojiPicker" class="emoji-picker">
              <div class="emoji-list">
                <span
                  v-for="emoji in emojiList"
                  :key="emoji"
                  class="emoji-item"
                  @click="insertEmoji(emoji)"
                >{{ emoji }}</span>
              </div>
            </div>

            <!-- 评论输入框 -->
            <div class="comment-input-area">
              <button class="emoji-btn" @click="showEmojiPicker = !showEmojiPicker">😊</button>
              <input
                v-model="commentText"
                type="text"
                placeholder="走心，说点好听的..."
                class="comment-input"
                @keyup.enter="submitComment"
                @focus="showEmojiPicker = false"
              />
              <div class="input-actions">
                <button class="action-icon-btn" @click="submitComment">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="commentText.trim() ? '#07c160' : '#999'" stroke-width="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- 私信弹窗 -->
    <WhisperModal
      v-model:visible="showMessageModal"
      :user="messageTargetUser"
      :remaining-count="remainingCount"
      placeholder="我们感情观念还挺一致诶"
      @send="onSendMessage"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import YoMessageBtnGroup from '@/components/YoMessageBtnGroup.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import PublishModal from '@/components/PublishModal.vue'

const router = useRouter()
const activeTab = ref('hot')

// 私信弹窗相关
const showMessageModal = ref(false)
const currentMessagePost = ref<Post | null>(null)
const remainingCount = ref(1)

// 发布弹窗相关
const showPublishModal = ref(false)

// 将当前帖子转为 WhisperModal 需要的用户对象
const messageTargetUser = computed(() => {
  if (!currentMessagePost.value) return null
  return {
    avatar: currentMessagePost.value.avatar,
    nickname: currentMessagePost.value.nickname,
    meta: currentMessagePost.value.meta,
  }
})

interface LikeUser {
  avatar: string
}

interface Post {
  id: number
  avatar: string
  nickname: string
  verified: boolean
  meta: string
  isFollowing: boolean
  content: string
  images?: string[]
  comments: number
  likes: number
  isLiked: boolean
  likeUsers?: LikeUser[]
}

// AI 辅助生成消息
const aiSuggestions = [
  '你的性格很吸引人，想多了解你一些~',
  '看了你的介绍，觉得我们很合拍呢！',
  '你好呀，可以认识一下吗？',
  '你的兴趣爱好和我好像，有机会一起聊聊？',
]

// 评论弹窗相关
const showCommentModal = ref(false)
const currentCommentPost = ref<Post | null>(null)
const commentText = ref('')
const showEmojiPicker = ref(false)

// 表情列表
const emojiList = ['👍', '❤️', '😂', '😍', '🤔', '👏', '🎉', '🔥', '💯', '✨', '🥰', '😘']

interface Comment {
  id: number
  avatar: string
  nickname: string
  gender?: string
  meta?: string
  content: string
  time: string
  likes: number
  isLiked: boolean
}

// 模拟评论数据
const commentsMap = ref<Map<number, Comment[]>>(new Map())

// 初始化 mock 评论数据
const initMockComments = () => {
  // 帖子1的评论（2条）
  commentsMap.value.set(1, [
    {
      id: 1,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      nickname: '小可爱',
      gender: 'female',
      meta: '95年 · 杭州 · 本科 · 互联网',
      content: '哈哈哈，笑死我了😂',
      time: '10分钟前',
      likes: 12,
      isLiked: false,
    },
    {
      id: 2,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      nickname: '匿名用户',
      gender: 'male',
      meta: '93年 · 北京 · 硕士 · 金融',
      content: '祝你早日找到对象！',
      time: '30分钟前',
      likes: 8,
      isLiked: false,
    },
  ])
  
  // 帖子2的评论（2条）
  commentsMap.value.set(2, [
    {
      id: 1,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      nickname: 'yao',
      gender: 'male',
      meta: '89年 · 上海 · 硕士 · 通信/电子',
      content: '你好呀',
      time: '7小时前',
      likes: 0,
      isLiked: false,
    },
    {
      id: 2,
      userId: 50,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      nickname: '穆',
      gender: 'male',
      meta: '87年 · 上海 · 硕士 · 生产/制造',
      content: '你好呀',
      time: '6小时前',
      likes: 0,
      isLiked: false,
    },
  ])
}
initMockComments()

// 获取当前帖子的评论列表
const currentComments = computed(() => {
  if (!currentCommentPost.value) return []
  return commentsMap.value.get(currentCommentPost.value.id) || []
})

// 热门帖子数据
const hotPosts = ref<Post[]>([
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    nickname: '阳光男孩',
    verified: true,
    meta: '29岁 · 杭州 · 互联网程序员 · 浙江大学',
    isFollowing: false,
    content: '杭州互联网大厂程序员，工作稳定。\n\n喜欢打篮球、跑步，保持运动习惯。周末喜欢和朋友聚会或者宅家打游戏。性格偏i但熟了之后可e，希望能遇到志同道合的你。\n\n相信真诚的人总会相遇，期待那个对的你。',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=400&h=400&fit=crop',
    ],
    comments: 28,
    likes: 156,
    isLiked: false,
    likeUsers: [
      { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    ],
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '莉莉安',
    verified: true,
    meta: '00年 · 成都 · 同行业',
    isFollowing: false,
    content: '找个一起进步的人，互相理解互相支持，一起变得更好～',
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop',
    ],
    comments: 2,
    likes: 328,
    isLiked: true,
    likeUsers: [
      { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    ],
  },
])

// 同城帖子数据
const localPosts = ref<Post[]>([
  {
    id: 101,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    nickname: '橙子',
    verified: true,
    meta: '96年 · 上海 · 本科',
    isFollowing: false,
    content: '上海同城找搭子！周末一起探店、看电影、逛街～喜欢美食和摄影的小伙伴快来',
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop',
    ],
    comments: 8,
    likes: 256,
    isLiked: false,
    likeUsers: [
      { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    ],
  },
  {
    id: 102,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    nickname: '小北',
    verified: false,
    meta: '97年 · 北京 · 互联网',
    isFollowing: false,
    content: '北京朝阳，周末有一起去爬山的小伙伴吗？或者剧本杀也行！',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=400&fit=crop',
    ],
    comments: 15,
    likes: 189,
    isLiked: true,
    likeUsers: [
      { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    ],
  },
])

// 最新帖子数据
const latestPosts = ref<Post[]>([
  {
    id: 201,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    nickname: '小鱼',
    verified: true,
    meta: '99年 · 杭州 · 本科',
    isFollowing: false,
    content: '刚刚发布的动态，想找志同道合的朋友～',
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
    ],
    comments: 0,
    likes: 12,
    isLiked: false,
    likeUsers: [],
  },
])

// 根据Tab筛选帖子
const filteredPosts = computed(() => {
  switch (activeTab.value) {
    case 'hot':
      return hotPosts.value
    case 'local':
      return localPosts.value
    case 'latest':
      return latestPosts.value
    default:
      return hotPosts.value
  }
})

const goBack = () => {
  router.back()
}

const goToTopic = () => {
  console.log('跳转到话题详情')
}

const goToPostDetail = (post: Post) => {
  router.push(`/post/${post.id}`)
}

// ShareValues 用户ID 到 MarriageRecommend 用户ID 的映射
const userIdMapping: Record<number, number> = {
  1: 1, // 阳光男孩 -> Min
  2: 3, // 莉莉安 -> 诗涵
}

const goToUserProfile = (post: Post) => {
  // 映射到 MarriageRecommend 对应的用户ID
  const marriageUserId = userIdMapping[post.id] || post.id
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${marriageUserId}`)
  router.push(`/user/${marriageUserId}`)
}

const goToPublish = () => {
  router.push('/publish')
}

const toggleFollow = (post: Post) => {
  post.isFollowing = !post.isFollowing
}

const toggleLike = (post: Post) => {
  post.isLiked = !post.isLiked
  post.likes += post.isLiked ? 1 : -1
}

const onMessageClick = (post: Post) => {
  currentMessagePost.value = post
  showMessageModal.value = true
}

const onSendMessage = (content: string) => {
  if (!content.trim() || remainingCount.value <= 0) return
  
  console.log(`已向 ${currentMessagePost.value?.nickname} 发送悄悄话: ${content}`)
  showMessageModal.value = false
  currentMessagePost.value = null
  remainingCount.value--
}

// 评论弹窗方法
const openCommentModal = (post: Post) => {
  currentCommentPost.value = post
  showCommentModal.value = true
  commentText.value = ''
  showEmojiPicker.value = false
}

const closeCommentModal = () => {
  showCommentModal.value = false
  currentCommentPost.value = null
  commentText.value = ''
  showEmojiPicker.value = false
}

const insertEmoji = (emoji: string) => {
  commentText.value += emoji
  showEmojiPicker.value = false
}

const submitComment = () => {
  if (!commentText.value.trim() || !currentCommentPost.value) return

  const newComment: Comment = {
    id: Date.now(),
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    nickname: '我',
    content: commentText.value.trim(),
    time: '刚刚',
    likes: 0,
    isLiked: false,
  }

  const postId = currentCommentPost.value.id
  const existingComments = commentsMap.value.get(postId) || []
  commentsMap.value.set(postId, [newComment, ...existingComments])

  // 更新评论数
  currentCommentPost.value.comments++

  commentText.value = ''
}

const toggleCommentLike = (comment: Comment) => {
  comment.isLiked = !comment.isLiked
  comment.likes += comment.isLiked ? 1 : -1
}
</script>

<style scoped>
.share-values-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

/* 顶部导航 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.placeholder {
  width: 40px;
}

/* 话题头部 */
.topic-header {
  background: white;
  margin-bottom: 8px;
}

.topic-bg {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.topic-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.topic-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%);
}

.topic-info {
  position: absolute;
  bottom: 16px;
  left: 16px;
  right: 16px;
  color: white;
}

.topic-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.topic-tag {
  font-size: 20px;
  font-weight: 700;
}

.topic-name {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.topic-new {
  font-size: 10px;
  background: #07c160;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
}

.topic-stats {
  font-size: 13px;
  opacity: 0.9;
}

.topic-stats .divider {
  margin: 0 8px;
}

.topic-desc {
  padding: 16px;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.topic-desc p {
  margin: 0;
}

/* 标签切换 */
.tab-section {
  display: flex;
  background: white;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}

.tab-item {
  padding: 14px 20px;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  position: relative;
}

.tab-item.active {
  color: #333;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 20px;
  right: 20px;
  height: 3px;
  background: #07c160;
  border-radius: 2px;
}

/* 帖子列表 */
.post-list {
  padding: 8px 16px;
}

.post-item {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 8px;
}

/* 用户头部 */
.user-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
  cursor: pointer;
}

.user-info {
  flex: 1;
  cursor: pointer;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}

.nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.verified-icon {
  color: #FF6B6B;
  font-size: 14px;
}

.user-meta {
  font-size: 13px;
  color: #07c160;
}

.follow-btn {
  padding: 6px 16px;
  border: 1px solid #07c160;
  background: white;
  color: #07c160;
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
}

/* 帖子内容 */
.post-content {
  margin-bottom: 12px;
}

.post-text {
  font-size: 15px;
  color: #333;
  line-height: 1.6;
  margin: 0 0 12px;
  white-space: pre-line;
}

.post-images {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.post-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}

/* 话题标签 */
.topic-tag-row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
  margin-bottom: 12px;
  cursor: pointer;
}

.tag-icon {
  color: #999;
  font-size: 14px;
}

.tag-text {
  font-size: 14px;
  color: #666;
}

/* 点赞区域 */
.likes-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  margin: 0 16px;
  border-bottom: 1px solid #f5f5f5;
}

.like-avatars {
  display: flex;
  margin-left: 6px;
}

.like-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  margin-left: -6px;
}

.like-text {
  font-size: 14px;
  color: #666;
}

/* 底部操作 */
.post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5;
  gap: 16px;
}

.post-actions :deep(.yo-message-combo-btn) {
  flex: 0 0 auto;
  padding: 4px 12px;
}

.action-stats {
  display: flex;
  align-items: center;
  gap: 20px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #999;
  font-size: 13px;
  cursor: pointer;
}

.action-btn.private-msg {
  color: #07c160;
}

/* 悬浮按钮 */
.fab-button {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  background: #07c160;
  color: white;
  padding: 14px 28px;
  border-radius: 28px;
  font-size: 15px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.4);
  cursor: pointer;
  z-index: 100;
}

/* 评论弹窗 */
.comment-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2001;
}

.comment-modal {
  background: white;
  border-radius: 16px 16px 0 0;
  width: 100%;
  max-width: 480px;
  height: 70vh;
  display: flex;
  flex-direction: column;
}

.comment-modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
}

.comment-count {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.comment-close-btn {
  position: absolute;
  left: 16px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  color: #666;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.comment-moment-preview {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
}

.preview-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.preview-content {
  flex: 1;
  min-width: 0;
}

.preview-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.preview-text {
  font-size: 13px;
  color: #666;
  line-height: 1.4;
}

.comments-header {
  padding: 12px 16px 8px;
  border-bottom: 1px solid #f5f5f5;
}

.comments-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.comment-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
}

.comment-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 16px;
  color: #999;
}

.comment-empty .empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.comment-empty .empty-text {
  font-size: 14px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #f5f5f5;
}

.comment-item:last-child {
  border-bottom: none;
}

.comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-content {
  flex: 1;
}

.comment-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.comment-user-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.comment-name {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.comment-text {
  font-size: 15px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 8px;
}

.comment-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.comment-time {
  font-size: 12px;
  color: #999;
}

.comment-like {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #999;
  font-size: 12px;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.2s;
}

.comment-like.liked {
  color: #ff6b6b;
}

.emoji-picker {
  padding: 12px 16px;
  border-top: 1px solid #f0f0f0;
  background: #fafafa;
}

.emoji-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.emoji-item {
  font-size: 24px;
  cursor: pointer;
  padding: 4px;
  border-radius: 8px;
  transition: background 0.2s;
}

.emoji-item:hover {
  background: #e0e0e0;
}

.comment-input-area {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid #f0f0f0;
  background: white;
}

.emoji-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.emoji-btn:hover {
  background: #e0e0e0;
}

.comment-input {
  flex: 1;
  height: 40px;
  border-radius: 20px;
  border: 1px solid #e0e0e0;
  padding: 0 16px;
  font-size: 14px;
  outline: none;
  background: #f5f5f5;
}

.comment-input:focus {
  border-color: #07c160;
  background: white;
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
</style>
