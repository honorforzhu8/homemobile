<template>
  <div class="user-profile-page">
    <!-- 顶部导航 -->
    <div class="nav-bar">
      <button class="nav-back" @click="goBack">
        <v-icon size="22" color="#fff">mdi-chevron-left</v-icon>
      </button>
      <span class="nav-title">个人主页</span>
      <button class="nav-share">
        <v-icon size="20" color="#fff">mdi-share-variant</v-icon>
      </button>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <v-progress-circular indeterminate color="#5d4037" size="40"></v-progress-circular>
      <p>加载中...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <v-icon size="40" color="error">mdi-alert-circle</v-icon>
      <p>加载失败</p>
      <button class="retry-btn" @click="refetch">重新加载</button>
    </div>

    <!-- 用户内容 -->
    <div v-else-if="userData" class="profile-content">

      <!-- 顶部用户信息卡 -->
      <div class="user-header">
        <!-- 头像 -->
        <div class="avatar-wrapper">
          <img :src="userData.avatar" class="user-avatar" alt="avatar" />
          <div class="online-dot"></div>
        </div>

        <!-- 基本信息 -->
        <div class="header-info">
          <div class="name-row">
            <span class="nickname">{{ userData.nickname }}</span>
            <span class="gender-badge female">♀ {{ userData.age }}岁</span>
          </div>
          <div class="location-row">
            <v-icon size="13" color="#a1887f">mdi-map-marker</v-icon>
            <span>{{ userData.city }}</span>
            <span class="dot-sep">·</span>
            <span>{{ userData.school }}</span>
          </div>
          <div class="stats-row">
            <div class="stat-item">
              <strong>{{ userStats.followers }}</strong>
              <span>粉丝</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <strong>{{ userStats.following }}</strong>
              <span>关注</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <strong>{{ userStats.visitors }}</strong>
              <span>访客</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 标签 -->
      <div class="tags-strip">
        <span v-for="(tag, i) in userData.tags" :key="i" class="tag-pill">{{ tag }}</span>
      </div>

      <!-- 标签页导航 -->
      <div class="tab-nav">
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'about' }"
          @click="activeTab = 'about'"
        >关于我</button>
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'moments' }"
          @click="activeTab = 'moments'"
        >动态 {{ momentsCount }}</button>
      </div>

      <!-- ===== 关于我 ===== -->
      <div v-if="activeTab === 'about'" class="about-section">

        <!-- 个人签名 -->
        <div class="bio-card">
          <div class="bio-icon">✍️</div>
          <p class="bio-main">{{ userData.description }}</p>
        </div>

        <!-- 个人简介 -->
        <div class="section-card">
          <div class="section-title">
            <span class="section-title-bar"></span>个人简介
          </div>
          <p class="bio-text">主动关注就是喜欢，欢迎扔我悄悄话哦～</p>
          <p class="bio-text">性格随和好相处。有点选择困难症，所以不希望你也是一个优柔寡断的人。</p>
          <p class="bio-text">平时闲暇时间喜欢出去旅行，身体和灵魂总要有一个在路上。一年会去2-3个地方，体验不同地方的风土人情。如果有相同兴趣爱好的，我们可以组队哦。</p>
          <p class="bio-text">我的理想型是：本科以上、有稳定工作收入，最好是有房有车、情绪稳定不冷暴力。年龄92-97年，身高175及以上、定居上海。兴趣爱好相投，一起过有趣的人生。</p>
          <p class="bio-highlight">【注：没实名/没照片的、加我好友不聊天的，就不要打扰了，谢谢！】</p>
        </div>

        <!-- 兴趣爱好 -->
        <div class="section-card">
          <div class="section-title">
            <span class="section-title-bar"></span>兴趣爱好
          </div>
          <div class="hobby-list">
            <span class="hobby-item" v-for="(h, i) in hobbies" :key="i">
              <span class="hobby-icon">{{ h.icon }}</span>{{ h.label }}
            </span>
          </div>
        </div>

        <!-- 基本资料 -->
        <div class="section-card">
          <div class="section-title">
            <span class="section-title-bar"></span>基本资料
          </div>
          <div class="info-grid">
            <div class="info-row" v-for="(row, i) in infoRows" :key="i">
              <span class="info-label">{{ row.label }}</span>
              <span class="info-value">{{ row.value }}</span>
            </div>
          </div>
        </div>

      </div>

      <!-- ===== 动态 ===== -->
      <div v-if="activeTab === 'moments'" class="moments-section">
        <div v-for="moment in momentsList" :key="moment.id" class="moment-card">
          <!-- 动态头部 -->
          <div class="moment-header">
            <img :src="userData.avatar" class="moment-avatar" alt="avatar" />
            <div class="moment-meta">
              <span class="moment-name">{{ userData.nickname }}</span>
              <span class="moment-time">{{ moment.time }}</span>
            </div>
          </div>
          <!-- 动态内容 -->
          <p class="moment-content">{{ moment.content }}</p>
          <!-- 动态图片 -->
          <div v-if="moment.images?.length" class="moment-img-grid" :class="`grid-${moment.images.length}`">
            <img
              v-for="(img, idx) in moment.images"
              :key="idx"
              :src="img"
              class="moment-img"
              alt=""
            />
          </div>
          <!-- 互动栏 -->
          <div class="moment-actions">
            <YoMessageBtnGroup @click="handleSendMessage" />
            <button class="action-btn">
              <v-icon size="16" color="#a1887f">mdi-heart-outline</v-icon>
              <span>{{ moment.likes }}</span>
            </button>
            <button class="action-btn">
              <v-icon size="16" color="#a1887f">mdi-comment-outline</v-icon>
              <span>{{ moment.comments }}</span>
            </button>
          </div>
        </div>
      </div>

    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-bar">
      <button class="btn-follow" @click="handleFollow">
        <v-icon size="18">mdi-heart</v-icon>
        关注
      </button>
      <button class="btn-note" @click="handleSendNote">
        <v-icon size="18">mdi-email-outline</v-icon>
        小纸条
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import YoMessageBtnGroup from '@/components/YoMessageBtnGroup.vue'

const route = useRoute()
const router = useRouter()

const userId = computed(() => route.params.id as string)

const goBack = () => router.back()

const activeTab = ref('about')
const momentsCount = ref(11)

const userStats = ref({
  followers: 128,
  following: 56,
  visitors: 1024
})

const hobbies = ref([
  { icon: '📸', label: '旅行摄影' },
  { icon: '🥾', label: '户外运动' },
  { icon: '📚', label: '阅读' },
  { icon: '🍜', label: '美食探店' },
  { icon: '🎵', label: '音乐' },
  { icon: '⛰️', label: '登山徒步' },
])

const infoRows = ref([
  { label: '家乡', value: '武汉' },
  { label: '现居', value: '上海' },
  { label: '学历', value: '硕士' },
  { label: '院校', value: '上海交通大学' },
  { label: '职业', value: '产品经理' },
  { label: '年收入', value: '30w+' },
  { label: '身高', value: '168cm' },
  { label: '体重', value: '52kg' },
  { label: '星座', value: '天秤座' },
  { label: '血型', value: 'O型' },
  { label: '婚况', value: '未婚' },
  { label: '饮酒', value: '偶尔' },
])

const momentsList = ref([
  {
    id: 1,
    content: '今天天气真好，去公园散步看到了很多漂亮的花花～🌸',
    time: '2小时前',
    likes: 23,
    comments: 5,
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1462275646964-a0e3f2f37b3b?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 2,
    content: '读了一本好书，感悟很多。生活中最重要的是保持一颗平和的心态，珍惜当下的每一刻。📚',
    time: '昨天',
    likes: 45,
    comments: 8,
    images: []
  },
  {
    id: 3,
    content: '周末和朋友们一起聚餐，开心！美食总是能治愈一切～🍜',
    time: '3天前',
    likes: 38,
    comments: 12,
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop'
    ]
  }
])

const mockUserData = {
  id: 1001,
  nickname: '樱花小丸子',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face',
  city: '上海',
  age: 27,
  degree: '硕士',
  school: '上海交通大学',
  hometown: '武汉',
  tags: ['身高165+', '同省老乡', '985/211', '感情观相合', '兴趣相似', '硕博学历'],
  description: '腹有诗书气自华，喜欢阅读和旅行，期待遇见志同道合的你。',
}

const { isLoading, error, data: userData, refetch } = useQuery({
  queryKey: ['user', userId.value],
  queryFn: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockUserData
  },
  staleTime: 1000 * 60 * 5,
  refetchOnWindowFocus: false
})

const handleSendNote = () => {
  router.push(`/message/${userId.value}?type=note`)
}

const handleSendMessage = () => {
  router.push(`/message/${userId.value}`)
}

const handleFollow = () => {
  console.log('关注用户:', userId.value)
}
</script>

<style scoped>
.user-profile-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f4f0 0%, #f5ede6 100%);
  padding-bottom: 72px;
}

/* 顶部导航 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 8px;
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}

.nav-back,
.nav-share {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}
.nav-back:active, .nav-share:active { background: rgba(255,255,255,0.15); }

.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #fff;
}

/* 加载 / 错误 */
.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 16px;
  gap: 12px;
  color: #8d6e63;
  font-size: 14px;
}

.retry-btn {
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  color: #fff;
  border: none;
  padding: 8px 24px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 用户头部信息卡 */
.user-header {
  display: flex;
  gap: 14px;
  padding: 20px 16px 12px;
  background: #fff;
}

/* 头像 */
.avatar-wrapper {
  position: relative;
  flex-shrink: 0;
  width: 76px;
  height: 76px;
}

.user-avatar {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #fff;
  box-shadow: 0 2px 12px rgba(93, 64, 55, 0.2);
  display: block;
}

.online-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  background: #4caf50;
  border-radius: 50%;
  border: 2px solid #fff;
}

/* 头部右侧信息 */
.header-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nickname {
  font-size: 20px;
  font-weight: 700;
  color: #3e2723;
}

.gender-badge {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 500;
}
.gender-badge.female {
  background: rgba(233, 30, 99, 0.1);
  color: #e91e63;
}

.location-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #8d6e63;
}
.dot-sep { color: #c8b09a; }

.stats-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 4px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-item strong {
  font-size: 16px;
  font-weight: 700;
  color: #3e2723;
  line-height: 1.2;
}
.stat-item span {
  font-size: 11px;
  color: #a1887f;
}

.stat-divider {
  width: 1px;
  height: 24px;
  background: #e8d5c8;
}

/* 标签条 */
.tags-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px 14px;
  background: #fff;
  border-top: 1px solid #f5ede6;
}

.tag-pill {
  padding: 4px 12px;
  background: linear-gradient(135deg, #fff8f5 0%, #ffeede 100%);
  border: 1px solid rgba(210, 105, 30, 0.25);
  color: #8b4513;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

/* 标签页导航 */
.tab-nav {
  display: flex;
  background: #fff;
  border-bottom: 1px solid #f0e6df;
  margin-top: 8px;
}

.tab-btn {
  flex: 1;
  background: none;
  border: none;
  padding: 14px 0;
  font-size: 15px;
  color: #8d6e63;
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
}

.tab-btn.active {
  color: #5d4037;
  font-weight: 700;
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 36px;
  height: 3px;
  background: linear-gradient(90deg, #8d6e63 0%, #5d4037 100%);
  border-radius: 2px;
}

/* ===== 关于我 ===== */
.about-section {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 签名卡 */
.bio-card {
  background: linear-gradient(135deg, #fff8f5 0%, #fff0eb 100%);
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  border: 1px solid rgba(210, 105, 30, 0.12);
}

.bio-icon {
  font-size: 22px;
  line-height: 1;
  flex-shrink: 0;
  margin-top: 2px;
}

.bio-main {
  font-size: 14px;
  line-height: 1.7;
  color: #5d4037;
  font-weight: 500;
  font-style: italic;
  margin: 0;
}

/* 通用卡片 */
.section-card {
  background: #fff;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(139, 69, 19, 0.06);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #3e2723;
  margin-bottom: 14px;
}

.section-title-bar {
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #8d6e63 0%, #5d4037 100%);
  border-radius: 2px;
  flex-shrink: 0;
}

.bio-text {
  font-size: 14px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 10px;
}
.bio-text:last-of-type { margin-bottom: 0; }

.bio-highlight {
  font-size: 13px;
  color: #e74c3c;
  font-weight: 500;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #f0d6cc;
  line-height: 1.6;
}

/* 兴趣爱好 */
.hobby-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hobby-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: linear-gradient(135deg, #fff8f5 0%, #ffeede 100%);
  border-radius: 20px;
  border: 1px solid rgba(210, 105, 30, 0.2);
  font-size: 13px;
  color: #6d4c41;
  font-weight: 500;
}

.hobby-icon {
  font-size: 15px;
}

/* 基本资料网格 */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 8px;
  border-bottom: 1px solid #f5ede6;
}
.info-row:nth-last-child(-n+2) { border-bottom: none; }

.info-label {
  font-size: 12px;
  color: #a1887f;
}

.info-value {
  font-size: 13px;
  font-weight: 600;
  color: #3e2723;
}

/* ===== 动态 ===== */
.moments-section {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.moment-card {
  background: #fff;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(139, 69, 19, 0.06);
}

.moment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

/* 动态头像用 img 标签，固定 40×40 */
.moment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  display: block;
}

.moment-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.moment-name {
  font-size: 14px;
  font-weight: 600;
  color: #3e2723;
}

.moment-time {
  font-size: 12px;
  color: #a1887f;
}

.moment-content {
  font-size: 14px;
  line-height: 1.7;
  color: #444;
  margin-bottom: 10px;
}

/* 动态图片网格 */
.moment-img-grid {
  display: grid;
  gap: 6px;
  margin-bottom: 12px;
}
.moment-img-grid.grid-1 { grid-template-columns: 1fr; }
.moment-img-grid.grid-2 { grid-template-columns: repeat(2, 1fr); }
.moment-img-grid.grid-3 { grid-template-columns: repeat(3, 1fr); }

/* 动态图片用 img，不用 v-img，避免 padding-bottom 撑高 */
.moment-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}

/* 互动栏 */
.moment-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 10px;
  border-top: 1px solid #f5ede6;
}

.moment-actions :deep(.yo-message-combo-btn) {
  flex: 0 0 auto;
  background: transparent;
  padding: 0;
  gap: 2px;
}

.moment-actions :deep(.yo-message-combo-btn .yo-icon) {
  width: 16px;
  height: 16px;
  font-size: 8px;
  background: #667eea;
  color: white;
}

.moment-actions :deep(.yo-message-combo-btn .message-text) {
  color: #667eea;
  font-size: 11px;
  padding: 0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #a1887f;
  font-size: 13px;
  cursor: pointer;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 12px;
  padding: 10px 16px 20px;
  background: #fff;
  border-top: 1px solid #f0e6df;
  box-shadow: 0 -2px 12px rgba(93, 64, 55, 0.08);
  z-index: 100;
}

.btn-follow,
.btn-note {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 0;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
}
.btn-follow:active, .btn-note:active { opacity: 0.85; }

.btn-follow {
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  color: #fff;
  box-shadow: 0 4px 12px rgba(93, 64, 55, 0.3);
}

.btn-note {
  background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%);
  color: #fff;
  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
}
</style>
