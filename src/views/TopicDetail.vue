<template>
  <div class="topic-detail-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <v-icon icon="mdi-chevron-left" size="24" color="#333"></v-icon>
      </button>
      <h1 class="page-title">{{ topicInfo.name }}</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 话题头部 -->
    <div class="topic-header">
      <div class="topic-bg">
        <img :src="topicInfo.coverImage" alt="topic background" />
        <div class="topic-overlay"></div>
        <div class="topic-info">
          <div class="topic-title-row">
            <span class="topic-tag">#</span>
            <h2 class="topic-name">{{ topicInfo.name }}</h2>
          </div>
          <div class="topic-stats">
            <span>{{ topicInfo.views }} 浏览</span>
            <span class="divider">|</span>
            <span>{{ topicInfo.participants }} 参与</span>
          </div>
        </div>
      </div>
      <div class="topic-desc">
        <p>{{ topicInfo.description }}</p>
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
              <span v-if="post.gender === 'female'" class="gender-icon female">♀</span>
              <span v-else class="gender-icon male">♂</span>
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
            />
          </div>
        </div>

        <!-- 话题标签 -->
        <div class="topic-tag-row">
          <span class="tag-icon">#</span>
          <span class="tag-text">{{ topicInfo.name }}</span>
          <v-icon icon="mdi-chevron-right" size="16" color="#999"></v-icon>
        </div>

        <!-- 互动按钮 -->
        <div class="action-bar">
          <button class="action-btn" @click="toggleLike(post)">
            <v-icon :icon="post.isLiked ? 'mdi-heart' : 'mdi-heart-outline'" size="18" :color="post.isLiked ? '#ff6b9d' : '#666'"></v-icon>
            <span>{{ post.likes }}</span>
          </button>
          <button class="action-btn" @click="goToPostDetail(post)">
            <v-icon icon="mdi-comment-outline" size="18" color="#666"></v-icon>
            <span>{{ post.comments }}</span>
          </button>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="filteredPosts.length === 0" class="empty-state">
        <v-icon icon="mdi-file-document-outline" size="48" color="#ccc"></v-icon>
        <div class="empty-text">暂无帖子</div>
      </div>
    </div>

    <!-- 发布按钮 -->
    <button class="publish-btn" @click="goToPublish">
      <v-icon icon="mdi-plus" size="24" color="white"></v-icon>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

interface Post {
  id: number
  avatar: string
  nickname: string
  gender: 'male' | 'female'
  meta: string
  isFollowing: boolean
  content: string
  images?: string[]
  comments: number
  likes: number
  isLiked: boolean
}

const activeTab = ref('hot')

// 话题信息（根据路由参数获取）
const topicInfo = ref({
  id: 1,
  name: '女生请回答',
  coverImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=400&fit=crop',
  views: '186.5万',
  participants: '3.2万',
  description: '女生视角的情感问答，真实分享你的想法和经历',
})

// 热门帖子
const hotPosts = ref<Post[]>([
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '小雨',
    gender: 'female',
    meta: '98年 · 上海 · 本科',
    isFollowing: false,
    content: '男生真的在意女生的学历吗？我是本科，男朋友是硕士，总觉得他家里人有点介意...',
    comments: 56,
    likes: 328,
    isLiked: false,
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '橘子汽水',
    gender: 'female',
    meta: '97年 · 北京 · 互联网',
    isFollowing: false,
    content: '想问下女生们，你们会在意男朋友的身高吗？我165，男朋友175，会不会太矮了？',
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop',
    ],
    comments: 89,
    likes: 567,
    isLiked: true,
  },
])

// 同城帖子
const localPosts = ref<Post[]>([
  {
    id: 101,
    avatar: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop',
    nickname: 'CC',
    gender: 'female',
    meta: '96年 · 上海 · 金融',
    isFollowing: false,
    content: '上海的女生们，你们择偶最看重什么？最近相亲遇到好几个，不知道怎么选',
    comments: 34,
    likes: 189,
    isLiked: false,
  },
])

// 最新帖子
const latestPosts = ref<Post[]>([
  {
    id: 201,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
    nickname: '小芳',
    gender: 'female',
    meta: '99年 · 杭州 · 本科',
    isFollowing: false,
    content: '姐妹们，第一次约会应该AA吗？还是男生付钱？',
    comments: 12,
    likes: 45,
    isLiked: false,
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

// 根据话题ID加载话题信息
const loadTopicInfo = () => {
  const topicId = route.params.id
  // 根据ID加载不同话题的数据
  const topics: Record<string, typeof topicInfo.value> = {
    '1': { 
      id: 1, 
      name: '成年人的恋爱须知', 
      coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=400&fit=crop', 
      views: '2250.1万', 
      participants: '8.6万', 
      description: '成年人有哪些恋爱中的默认规则呢？分享你的恋爱心得' 
    },
    '2': { 
      id: 2, 
      name: '女生请回答', 
      coverImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=400&fit=crop', 
      views: '186.5万', 
      participants: '3.2万', 
      description: '女生视角的情感问答，真实分享你的想法和经历' 
    },
    '3': { 
      id: 3, 
      name: '有趣的魂韵终...', 
      coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=400&fit=crop', 
      views: '125.3万', 
      participants: '2.8万', 
      description: '有趣的魂韵终会相遇，分享你的有趣瞬间' 
    },
    '4': { 
      id: 4, 
      name: '坏情绪回收站', 
      coverImage: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=800&h=400&fit=crop', 
      views: '98.7万', 
      participants: '1.5万', 
      description: '把坏情绪倒进来，轻装上阵重新出发' 
    },
    '5': { 
      id: 5, 
      name: '浅浅摆烂一下', 
      coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop', 
      views: '76.2万', 
      participants: '1.2万', 
      description: '偶尔摆烂也是生活的一部分，分享一下你的摆烂日常' 
    },
  }
  
  if (topicId && topics[topicId as string]) {
    topicInfo.value = topics[topicId as string]
    // 根据话题ID加载对应的帖子
    loadPostsByTopic(topicId as string)
  }
}

// 根据话题加载帖子
const loadPostsByTopic = (topicId: string) => {
  // 话题2: 女生请回答
  if (topicId === '2') {
    hotPosts.value = [
      {
        id: 1,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
        nickname: '小雨',
        gender: 'female',
        meta: '98年 · 上海 · 本科',
        isFollowing: false,
        content: '男生真的在意女生的学历吗？我是本科，男朋友是硕士，总觉得他家里人有点介意...',
        comments: 56,
        likes: 328,
        isLiked: false,
      },
      {
        id: 2,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
        nickname: '橘子汽水',
        gender: 'female',
        meta: '97年 · 北京 · 互联网',
        isFollowing: false,
        content: '想问下女生们，你们会在意男朋友的身高吗？我165，男朋友175，会不会太矮了？',
        images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop'],
        comments: 89,
        likes: 567,
        isLiked: true,
      },
    ]
    localPosts.value = [
      {
        id: 101,
        avatar: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop',
        nickname: 'CC',
        gender: 'female',
        meta: '96年 · 上海 · 金融',
        isFollowing: false,
        content: '上海的女生们，你们择偶最看重什么？最近相亲遇到好几个，不知道怎么选',
        comments: 34,
        likes: 189,
        isLiked: false,
      },
    ]
    latestPosts.value = [
      {
        id: 201,
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
        nickname: '小芳',
        gender: 'female',
        meta: '99年 · 杭州 · 本科',
        isFollowing: false,
        content: '姐妹们，第一次约会应该AA吗？还是男生付钱？',
        comments: 12,
        likes: 45,
        isLiked: false,
      },
    ]
  }
  // 话题3: 有趣的魂韵终...
  else if (topicId === '3') {
    hotPosts.value = [
      {
        id: 1,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop',
        nickname: '有趣的小可爱',
        gender: 'female',
        meta: '97年 · 成都 · 设计师',
        isFollowing: false,
        content: '今天面试，面试官问我最大的优点是什么，我说：我很会摸鱼但看起来很忙...',
        comments: 128,
        likes: 892,
        isLiked: true,
        images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop'],
      },
    ]
    localPosts.value = []
    latestPosts.value = []
  }
  // 话题4: 坏情绪回收站
  else if (topicId === '4') {
    hotPosts.value = [
      {
        id: 1,
        avatar: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=200&h=200&fit=crop',
        nickname: '深夜emo',
        gender: 'male',
        meta: '89年 · 深圳 · 程序员',
        isFollowing: false,
        content: '最近工作压力好大，每天都加班到很晚，感觉自己的生活完全被工作占据了。想辞职但又怕找不到更好的工作...',
        comments: 23,
        likes: 156,
        isLiked: false,
      },
    ]
    localPosts.value = []
    latestPosts.value = []
  }
  // 话题5: 浅浅摆烂一下
  else if (topicId === '5') {
    hotPosts.value = [
      {
        id: 1,
        avatar: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop',
        nickname: '摸鱼达人',
        gender: 'female',
        meta: '96年 · 北京 · 运营',
        isFollowing: false,
        content: '周五了，决定浅浅摆烂一下。电脑开着，人已经下班了（心理上）',
        comments: 67,
        likes: 445,
        isLiked: true,
        images: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop'],
      },
    ]
    localPosts.value = []
    latestPosts.value = []
  }
}

const goBack = () => {
  router.back()
}

const goToUserProfile = (post: Post) => {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${post.id}`)
  router.push(`/user/${post.id}`)
}

const goToPostDetail = (post: Post) => {
  router.push(`/post/${post.id}`)
}

const goToPublish = () => {
  console.log('发布帖子')
}

const toggleFollow = (post: Post) => {
  post.isFollowing = !post.isFollowing
}

const toggleLike = (post: Post) => {
  post.isLiked = !post.isLiked
  post.likes += post.isLiked ? 1 : -1
}

onMounted(() => {
  loadTopicInfo()
})
</script>

<style scoped lang="scss">
.topic-detail-page {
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
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  max-width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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
  height: 160px;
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
  background: linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%);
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
  color: #07c160;
}

.topic-name {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.topic-stats {
  font-size: 13px;
  opacity: 0.9;
}

.divider {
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
  margin-bottom: 8px;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 15px;
  color: #666;
  position: relative;
  cursor: pointer;
}

.tab-item.active {
  color: #07c160;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #07c160;
  border-radius: 2px;
}

/* 帖子列表 */
.post-list {
  padding: 0 8px;
}

.post-item {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 8px;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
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
}

.nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.gender-icon {
  font-size: 14px;
  font-weight: 600;
}

.gender-icon.female {
  color: #ff6b9d;
}

.gender-icon.male {
  color: #4a90d9;
}

.user-meta {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.follow-btn {
  padding: 6px 16px;
  border: 1px solid #07c160;
  background: white;
  color: #07c160;
  border-radius: 16px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.follow-btn:hover {
  background: #f0fff4;
}

/* 帖子内容 */
.post-content {
  cursor: pointer;
}

.post-text {
  font-size: 15px;
  color: #333;
  line-height: 1.6;
  margin: 0 0 12px;
  white-space: pre-wrap;
}

.post-images {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 12px;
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
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 12px;
}

.tag-icon {
  color: #07c160;
  font-weight: 600;
}

.tag-text {
  flex: 1;
  font-size: 13px;
  color: #666;
}

/* 互动按钮 */
.action-bar {
  display: flex;
  gap: 24px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  padding: 4px 8px;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 12px;
}

.empty-text {
  font-size: 14px;
  color: #999;
}

/* 发布按钮 */
.publish-btn {
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #07c160;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.3);
}
</style>
