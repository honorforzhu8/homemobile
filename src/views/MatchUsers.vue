<template>
  <div class="match-users">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">
        <v-icon size="18" color="#FFD700">mdi-star-four-points</v-icon>
        合拍的人
      </div>
      <div class="header-right"></div>
    </div>



    <!-- 加载状态 -->
    <div v-if="isLoading && matchUsers.length === 0" class="loading-state">
      <v-progress-circular indeterminate color="primary" size="40" />
      <span class="loading-text">寻找合拍的人...</span>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="isError" class="error-state">
      <v-icon size="48" color="#999">mdi-alert-circle-outline</v-icon>
      <span class="error-text">加载失败，请稍后重试</span>
      <button class="retry-btn" @click="refetch">重新加载</button>
    </div>

    <!-- 空状态 -->
    <div v-else-if="matchUsers.length === 0" class="empty-state">
      <v-icon size="48" color="#ccc">mdi-account-search</v-icon>
      <span class="empty-text">暂无匹配的用户</span>
      <button class="retry-btn" @click="refetch">重新加载</button>
    </div>

    <!-- 用户列表 -->
    <div v-else class="users-list" ref="scrollContainer" @scroll="handleScroll">
      <div v-for="user in matchUsers" :key="user.id" class="user-card" :style="{ background: getCardColor(user.mbti) }">
        <div class="user-header">
          <div class="user-avatar" @click="goToProfile(user)">
            <img :src="user.avatar" :alt="user.name" class="blurred" />
            <div v-if="user.verified" class="verified-badge">
              <v-icon size="12" color="white">mdi-check</v-icon>
            </div>
          </div>
          <div class="user-info">
            <div class="user-name">{{ user.name }}</div>
            <div class="user-meta">{{ user.age }}岁 · {{ user.location }}</div>
            <div class="user-school">{{ user.school }} · {{ user.occupation }}</div>
          </div>
          <div class="match-score" :class="getScoreClass(user.score)">
            <div class="score-number">{{ user.score }}<span class="score-unit">%</span></div>
            <div class="score-label">合拍度</div>
          </div>
        </div>

        <div class="user-mbti">
          <span class="mbti-tag" :style="{ background: user.mbtiColor }">{{ user.mbti }}</span>
          <span v-for="(tag, index) in user.tags" :key="index" class="user-tag">{{ tag }}</span>
        </div>

        <div class="user-quote" v-if="user.quote">"{{ user.quote }}"</div>

        <div class="user-about" v-if="user.about">
          <span class="about-label">关于我：</span>
          <span class="about-text">{{ user.about }}</span>
        </div>

        <div class="view-profile" @click="viewProfile(user)">
          <span>查看主页</span>
          <v-icon size="16">mdi-chevron-right</v-icon>
        </div>
      </div>

      <!-- 加载更多 -->
      <div v-if="isFetchingNextPage" class="loading-more">
        <v-progress-circular indeterminate color="primary" size="24" />
        <span>加载更多...</span>
      </div>

      <!-- 没有更多 -->
      <div v-if="!hasNextPage && matchUsers?.length > 0" class="no-more">
        <span>没有更多用户了</span>
      </div>
    </div>

    <!-- 解锁弹窗 -->
    <v-dialog v-model="showUnlockModal" max-width="320" content-class="unlock-dialog" :scrim="false" elevation="0">
      <div v-if="selectedUser" class="unlock-simple">
        <button class="unlock-btn" @click="unlockUser">
          <v-icon size="20">mdi-lock-open-variant</v-icon>
          <span>解锁 (30<v-icon size="16" color="#FFD700">mdi-currency-usd</v-icon>)</span>
        </button>
      </div>
    </v-dialog>

    <!-- MBTI筛选弹窗 -->
    <v-dialog v-model="showMbtiFilter" max-width="320">
      <v-card class="filter-card">
        <div class="filter-title">选择MBTI类型</div>
        <div class="mbti-grid">
          <button 
            v-for="type in mbtiTypes" 
            :key="type"
            class="mbti-option"
            :class="{ active: selectedMbti === type }"
            @click="selectMbti(type)"
          >
            {{ type }}
          </button>
        </div>
        <button class="clear-filter" @click="selectMbti('')">清除筛选</button>
      </v-card>
    </v-dialog>

    <!-- 排序选项弹窗 -->
    <v-dialog v-model="showSortOptions" max-width="280">
      <v-card class="filter-card">
        <div class="filter-title">排序方式</div>
        <div class="sort-list">
          <div 
            v-for="option in sortOptions" 
            :key="option.value"
            class="sort-option"
            :class="{ active: sortBy === option.value }"
            @click="selectSort(option.value)"
          >
            <v-icon size="18">{{ option.icon }}</v-icon>
            <span>{{ option.label }}</span>
            <v-icon v-if="sortBy === option.value" size="18" color="primary">mdi-check</v-icon>
          </div>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useInfiniteQuery } from '@tanstack/vue-query'

const router = useRouter()

// ==================== 类型定义 ====================
interface MatchUser {
  id: number
  name: string
  nickname?: string
  age: number
  location: string
  school: string
  occupation: string
  avatar: string
  verified: boolean
  score: number
  mbti: string
  mbtiColor: string
  tags: string[]
  quote: string
  about: string
  compatibility?: string
  height?: string
  zodiac?: string
  verify?: string
  moments?: { id: number; content: string; images: string[]; likes: number; comments: number }[]
  introList?: { icon: string; text: string }[]
  photoCards?: { image: string; description?: string }[]
  basicInfo?: { icon: string; label: string; value: string }[]
  detailInfo?: { icon: string; label: string; value: string }[]
  qaCards?: { question: string; answer: string }[]
}

// ==================== 常量数据 ====================
const mbtiTypes = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP'
]

const locations = ['上海', '北京', '深圳', '杭州', '广州', '成都', '武汉', '南京', '苏州', '西安']
const schools = [
  '复旦大学', '上海交通大学', '清华大学', '北京大学', '浙江大学', '南京大学',
  '同济大学', '武汉大学', '华中科技大学', '中山大学', '四川大学', '西安交通大学',
  '柏林工业大学', '纽约大学', '伦敦大学', '东京大学', '悉尼大学',
  '南通大学', '湖北师范大学', '上海大学', '苏州大学', '东南大学'
]
const occupations = [
  '互联网/IT', '金融/投资', '医疗健康', '教育培训', '生产制造',
  '咨询服务', '市场营销', '设计创意', '媒体传播', '法律法务',
  '科研技术', '房地产', '政府机关', '自由职业', '创业'
]
const quotes = [
  '爱如海风，会在需要时温柔拂来',
  '爱情值得100%的双向倾注',
  '愿得一人心，白首不相离',
  '最好的爱情，是两个人一起变得更好',
  '真诚是爱情的基石',
  '期待那个懂我的人出现',
  '生活不止眼前的苟且，还有诗和远方',
  '相信缘分，也相信主动争取',
  '愿与你共度余生每一个平凡的日子',
  '寻找一个可以一起成长的人'
]
const tags = [
  ['年薪20w+', '有房有车', '热爱生活'],
  ['医疗行业', '热爱生活', '喜欢运动'],
  ['同家乡', '喜欢旅行', '美食达人'],
  ['有留学经历', '年薪30w+', '爱读书'],
  ['互联网行业', '技术专家', '喜欢游戏'],
  ['教育工作者', '耐心温柔', '喜欢孩子'],
  ['金融精英', '理财高手', '生活精致'],
  ['设计创意', '艺术气质', '喜欢摄影'],
  ['创业中', '拼搏进取', '未来可期'],
  ['公务员', '工作稳定', '顾家型']
]

// MBTI 兼容性矩阵 (简化版)
const mbtiCompatibility: Record<string, string[]> = {
  'INTJ': ['ENFP', 'ENTP', 'INTJ', 'INFJ'],
  'INTP': ['ENTJ', 'ESTJ', 'INTP', 'INFP'],
  'ENTJ': ['INTP', 'ISTP', 'ENTJ', 'ENFJ'],
  'ENTP': ['INTJ', 'INFJ', 'ENTP', 'ENFP'],
  'INFJ': ['ENTP', 'ENFP', 'INFJ', 'INTJ'],
  'INFP': ['ENFJ', 'ENTJ', 'INFP', 'INTP'],
  'ENFJ': ['INFP', 'ISFP', 'ENFJ', 'ENTJ'],
  'ENFP': ['INTJ', 'INFJ', 'ENFP', 'ENTP'],
  'ISTJ': ['ESFP', 'ESTP', 'ISTJ', 'ISFJ'],
  'ISFJ': ['ESFP', 'ESTP', 'ISFJ', 'ISTJ'],
  'ESTJ': ['ISTP', 'INTP', 'ESTJ', 'ESFJ'],
  'ESFJ': ['ISFP', 'ISTP', 'ESFJ', 'ESTJ'],
  'ISTP': ['ESFJ', 'ESTJ', 'ISTP', 'ISFP'],
  'ISFP': ['ENFJ', 'ESFJ', 'ISFP', 'ISTP'],
  'ESTP': ['ISFJ', 'ISTJ', 'ESTP', 'ESFP'],
  'ESFP': ['ISTJ', 'ISFJ', 'ESFP', 'ESTP']
}

const mbtiColors: Record<string, string> = {
  'INTJ': '#9b7cb6', 'INTP': '#7cb6d9', 'ENTJ': '#d97cb6', 'ENTP': '#b67cb6',
  'INFJ': '#7cd9b6', 'INFP': '#b6d97c', 'ENFJ': '#d9b67c', 'ENFP': '#d97c7c',
  'ISTJ': '#7c9bb6', 'ISFJ': '#9bd97c', 'ESTJ': '#d99b7c', 'ESFJ': '#d9d97c',
  'ISTP': '#7cb6b6', 'ISFP': '#b6b67c', 'ESTP': '#d9b6b6', 'ESFP': '#d9d9b6'
}

// ==================== 状态管理 ====================
const selectedMbti = ref('')
const showMbtiFilter = ref(false)
const showSortOptions = ref(false)
const sortBy = ref<'score' | 'age' | 'location'>('score')
const showUnlockModal = ref(false)
const selectedUser = ref<MatchUser | null>(null)
const scrollContainer = ref<HTMLElement | null>(null)

const sortOptions = [
  { value: 'score', label: '合拍度最高', icon: 'mdi-heart' },
  { value: 'age', label: '年龄相近', icon: 'mdi-cake-variant' },
  { value: 'location', label: '距离最近', icon: 'mdi-map-marker' }
]

const sortLabel = computed(() => {
  return sortOptions.find(o => o.value === sortBy.value)?.label || '排序'
})

// 当前用户MBTI (模拟)
const currentUserMbti = 'INTJ'

// ==================== 用户生成器 ====================
const firstNames = ['小', '晓', '雪', '雨', '晴', '风', '月', '星', '晨', '暮', '春', '夏', '秋', '冬']
const lastNames = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '林', '郭', '何', '高', '罗']
const nicknames = ['Serena', 'Aurora', 'Luna', 'Stella', 'Vera', 'Iris', 'Ruby', 'Jade', 'Sunny', 'Cloud', 'Ocean', 'River', 'Sky', 'Star', 'Moon']

function generateRandomUser(id: number): MatchUser {
  const mbti = mbtiTypes[Math.floor(Math.random() * mbtiTypes.length)]
  const location = locations[Math.floor(Math.random() * locations.length)]
  const school = schools[Math.floor(Math.random() * schools.length)]
  const occupation = occupations[Math.floor(Math.random() * occupations.length)]
  
  // 计算兼容性分数
  const compatibleTypes = mbtiCompatibility[currentUserMbti] || []
  let score: number
  if (compatibleTypes.includes(mbti)) {
    score = Math.floor(Math.random() * 15) + 85 // 85-100
  } else if (compatibleTypes.includes(mbti.slice(0, 2) + mbti.slice(2))) {
    score = Math.floor(Math.random() * 20) + 65 // 65-85
  } else {
    score = Math.floor(Math.random() * 30) + 40 // 40-70
  }
  
  // 生成姓名
  let name: string
  if (Math.random() > 0.5) {
    name = lastNames[Math.floor(Math.random() * lastNames.length)] + 
           firstNames[Math.floor(Math.random() * firstNames.length)] +
           (Math.random() > 0.7 ? firstNames[Math.floor(Math.random() * firstNames.length)] : '')
  } else {
    name = nicknames[Math.floor(Math.random() * nicknames.length)] + 
           (Math.random() > 0.6 ? Math.floor(Math.random() * 99) : '')
  }
  
  // 生成头像 - 只生成女性头像
  const avatarId = Math.floor(Math.random() * 70) + 1
  const avatar = `https://randomuser.me/api/portraits/women/${avatarId}.jpg`
  
  // 生成兼容性描述
  const compatibilityReasons = [
    `你的${currentUserMbti}与对方的${mbti}在认知功能上互补`,
    `你们都重视${Math.random() > 0.5 ? '深度交流' : '共同成长'}`,
    `${mbti}的${Math.random() > 0.5 ? '直觉' : '情感'}特质能平衡你的性格`,
    `在${Math.random() > 0.5 ? '决策方式' : '生活态度'}上高度契合`,
    `你们的性格类型是经典的${Math.random() > 0.5 ? '灵魂伴侣' : '黄金搭档'}组合`
  ]
  
  return {
    id,
    name,
    nickname: name,
    age: Math.floor(Math.random() * 15) + 24, // 24-38岁
    location,
    school,
    occupation,
    avatar,
    verified: Math.random() > 0.3,
    score,
    mbti,
    mbtiColor: mbtiColors[mbti] || '#90EE90',
    tags: tags[Math.floor(Math.random() * tags.length)],
    quote: Math.random() > 0.3 ? quotes[Math.floor(Math.random() * quotes.length)] : '',
    about: Math.random() > 0.4 ? generateAbout(occupation, location) : '',
    compatibility: compatibilityReasons[Math.floor(Math.random() * compatibilityReasons.length)],
    height: `${Math.floor(Math.random() * 20) + 155}cm`,
    zodiac: ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'][Math.floor(Math.random() * 12)]
  }
}

function generateAbout(occupation: string, location: string): string {
  const abouts = [
    `在${location}从事${occupation}工作，生活稳定，期待遇见那个对的人。`,
    `${occupation}从业者，热爱自己的工作，也在寻找生活的另一半。`,
    `现居${location}，${occupation}领域工作多年，希望能找到志同道合的你。`,
    `一个普通的${occupation}打工人，相信缘分，也相信主动。`,
    `在${location}打拼多年，事业小有成就，现在想找个伴一起走下去。`
  ]
  return abouts[Math.floor(Math.random() * abouts.length)]
}

function getCardColor(mbti: string): string {
  const colorMap: Record<string, string> = {
    'INTJ': '#e8d5f2', 'INTP': '#d5e8f2', 'ENTJ': '#f2d5e8', 'ENTP': '#e8d5f2',
    'INFJ': '#d5f2e8', 'INFP': '#e8f2d5', 'ENFJ': '#f2e8d5', 'ENFP': '#f2d5d5',
    'ISTJ': '#d5e0f2', 'ISFJ': '#e0f2d5', 'ESTJ': '#f2e0d5', 'ESFJ': '#f2f2d5',
    'ISTP': '#d5f2f2', 'ISFP': '#f2f2d5', 'ESTP': '#f2d5e0', 'ESFP': '#f2f0d5'
  }
  return colorMap[mbti] || '#e8f5e9'
}

function getScoreClass(score: number): string {
  if (score >= 90) return 'excellent'
  if (score >= 80) return 'good'
  if (score >= 60) return 'normal'
  return 'low'
}

// ==================== 固定女性用户数据 ====================
const femaleUsers: MatchUser[] = [
  {
    id: 1,
    name: '小雨',
    nickname: '小雨',
    age: 26,
    location: '上海',
    school: '复旦大学',
    occupation: '产品经理',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    verified: true,
    score: 98,
    mbti: 'ENFP',
    mbtiColor: '#d97c7c',
    tags: ['年薪25w+', '热爱生活', '喜欢旅行'],
    quote: '愿得一人心，白首不相离',
    about: '在上海从事互联网产品经理工作，性格开朗活泼，喜欢探索新鲜事物。周末喜欢去咖啡馆读书，或者和朋友一起去周边城市短途旅行。',
    compatibility: '你的INTJ与对方的ENFP在认知功能上互补，是经典的灵魂伴侣组合',
    height: '165cm',
    zodiac: '双子座',
    verify: '实名认证',
    moments: [
      { id: 1, content: '周末去了趟杭州，西湖的晚霞太美了 🌅', images: ['https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=400&h=400&fit=crop'], likes: 32, comments: 8 },
      { id: 2, content: '新发现一家很棒的咖啡馆，拿铁超好喝 ☕', images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'], likes: 28, comments: 5 },
      { id: 3, content: '读完《小王子》，又被治愈了一次 📚', images: [], likes: 45, comments: 12 }
    ],
    introList: [
      { icon: '💼', text: '互联网产品经理，工作稳定' },
      { icon: '☕', text: '咖啡爱好者，喜欢探索新店' },
      { icon: '✈️', text: '热爱旅行，足迹遍布江浙沪' },
      { icon: '📚', text: '喜欢阅读，偏爱文学和心理学' }
    ],
    photoCards: [
      { image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop', description: '生活照' },
      { image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop', description: '旅行中' },
      { image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop', description: '日常' },
      { image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop', description: '周末时光' },
      { image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop', description: '咖啡时光' },
      { image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=600&fit=crop', description: '旅行记忆' }
    ],
    basicInfo: [
      { icon: '📍', label: '所在地', value: '上海' },
      { icon: '🎓', label: '学历', value: '本科' },
      { icon: '💼', label: '职业', value: '产品经理' },
      { icon: '💰', label: '收入', value: '25-35万' }
    ],
    detailInfo: [
      { icon: '📏', label: '身高', value: '165cm' },
      { icon: '⭐', label: '星座', value: '双子座' },
      { icon: '🏠', label: '房车', value: '租房' },
      { icon: '🚬', label: '吸烟', value: '不吸烟' },
      { icon: '🍺', label: '饮酒', value: '偶尔' }
    ],
    qaCards: [
      { question: '理想的周末是怎样的？', answer: '睡到自然醒，然后去咖啡馆看书，下午和朋友聚餐，晚上看部电影。' },
      { question: '最看重的品质是什么？', answer: '真诚、有责任心、有共同话题。' },
      { question: '对未来生活的期待？', answer: '希望能和喜欢的人一起经营温馨的小家，偶尔旅行，平淡而幸福。' }
    ]
  },
  {
    id: 2,
    name: '晓雪',
    nickname: '晓雪',
    age: 28,
    location: '北京',
    school: '北京大学',
    occupation: '投资经理',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    verified: true,
    score: 95,
    mbti: 'INFJ',
    mbtiColor: '#7cd9b6',
    tags: ['年薪40w+', '知性优雅', '爱读书'],
    quote: '最好的爱情，是两个人一起变得更好',
    about: '金融从业者，工作稳定，生活精致。喜欢古典音乐和油画，周末常去美术馆和音乐会。',
    compatibility: '你们都重视深度交流，在决策方式上高度契合',
    height: '168cm',
    zodiac: '天秤座',
    verify: '实名认证',
    moments: [
      { id: 1, content: '国家大剧院的交响乐演出太震撼了 🎵', images: ['https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop'], likes: 38, comments: 6 },
      { id: 2, content: '周末去798看展，艺术的魅力无穷 🎨', images: ['https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=400&fit=crop'], likes: 42, comments: 9 }
    ],
    introList: [
      { icon: '💼', text: '投资经理，事业稳定' },
      { icon: '🎵', text: '古典音乐爱好者' },
      { icon: '🎨', text: '喜欢油画和美术馆' },
      { icon: '📖', text: '阅读是生活的一部分' }
    ],
    photoCards: [
      { image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop', description: '知性美' },
      { image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=600&fit=crop', description: '艺术时光' },
      { image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop', description: '工作照' },
      { image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=600&fit=crop', description: '优雅瞬间' },
      { image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=600&fit=crop', description: '生活美学' },
      { image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop', description: '自然光' }
    ],
    basicInfo: [
      { icon: '📍', label: '所在地', value: '北京' },
      { icon: '🎓', label: '学历', value: '硕士' },
      { icon: '💼', label: '职业', value: '投资经理' },
      { icon: '💰', label: '收入', value: '40-60万' }
    ],
    detailInfo: [
      { icon: '📏', label: '身高', value: '168cm' },
      { icon: '⭐', label: '星座', value: '天秤座' },
      { icon: '🏠', label: '房车', value: '已购房' },
      { icon: '🚬', label: '吸烟', value: '不吸烟' },
      { icon: '🍺', label: '饮酒', value: '社交场合' }
    ],
    qaCards: [
      { question: '最喜欢的艺术家？', answer: '莫奈，他的光影运用令人着迷。' },
      { question: '对另一半的期待？', answer: '成熟稳重，有精神共鸣，能一起成长。' },
      { question: '理想的生活状态？', answer: '事业与家庭平衡，有品质的生活。' }
    ]
  },
  {
    id: 3,
    name: 'Luna',
    nickname: 'Luna',
    age: 25,
    location: '深圳',
    school: '深圳大学',
    occupation: 'UI设计师',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    verified: true,
    score: 93,
    mbti: 'INFP',
    mbtiColor: '#b6d97c',
    tags: ['艺术气质', '喜欢摄影', '温柔体贴'],
    quote: '期待那个懂我的人出现',
    about: 'UI设计师一枚，热爱艺术和摄影，性格温柔细腻。喜欢记录生活中的美好瞬间，寻找能懂我的人。',
    compatibility: 'INFP的情感特质能平衡你的性格，在生活态度上高度契合',
    height: '162cm',
    zodiac: '双鱼座',
    verify: '学历认证',
    moments: [
      { id: 1, content: '今天的日落太美了，忍不住拍下来 🌇', images: ['https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400&h=400&fit=crop'], likes: 56, comments: 15 },
      { id: 2, content: '新设计的作品终于上线了，开心 ✨', images: ['https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop'], likes: 48, comments: 11 }
    ],
    introList: [
      { icon: '🎨', text: 'UI设计师，热爱创作' },
      { icon: '📷', text: '摄影爱好者，记录美好' },
      { icon: '🌅', text: '喜欢日落和大海' },
      { icon: '🐱', text: '铲屎官，有一只橘猫' }
    ],
    photoCards: [
      { image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop', description: '设计师日常' },
      { image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop', description: '摄影作品集' },
      { image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop', description: '自然光' },
      { image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop', description: '温柔时光' },
      { image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop', description: '艺术创作' },
      { image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=600&fit=crop', description: '海边记忆' }
    ],
    basicInfo: [
      { icon: '📍', label: '所在地', value: '深圳' },
      { icon: '🎓', label: '学历', value: '本科' },
      { icon: '💼', label: '职业', value: 'UI设计师' },
      { icon: '💰', label: '收入', value: '20-30万' }
    ],
    detailInfo: [
      { icon: '📏', label: '身高', value: '162cm' },
      { icon: '⭐', label: '星座', value: '双鱼座' },
      { icon: '🏠', label: '房车', value: '租房' },
      { icon: '🚬', label: '吸烟', value: '不吸烟' },
      { icon: '🍺', label: '饮酒', value: '偶尔' }
    ],
    qaCards: [
      { question: '最喜欢的设计风格？', answer: '极简主义，less is more。' },
      { question: '周末一般怎么过？', answer: '拍照、画画、撸猫，或者去海边发呆。' },
      { question: '对爱情的看法？', answer: '希望能找到灵魂伴侣，彼此理解和支持。' }
    ]
  }
]

// ==================== Vue Query ====================
const { 
  data: queryData, 
  isLoading,
  isError,
  refetch
} = useInfiniteQuery({
  queryKey: ['matchUsers'],
  queryFn: async () => {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 600))
    // 返回固定的3个女性用户
    return femaleUsers
  },
  getNextPageParam: () => undefined, // 只有一页
  initialPageParam: 0,
  staleTime: 5 * 60 * 1000, // 5分钟缓存
  retry: 2
})

// 合并所有分页数据
const matchUsers = computed(() => {
  if (!queryData.value) return []
  return queryData.value.pages.flat()
})

// ==================== 事件处理 ====================
const goBack = () => {
  router.back()
}

const viewProfile = (user: MatchUser) => {
  selectedUser.value = user
  showUnlockModal.value = true
}

const goToProfile = (user: MatchUser) => {
  // 点击头像直接跳转到个人主页
  const profileData = {
    id: user.id,
    nickname: user.nickname || user.name,
    avatar: user.avatar,
    age: user.age,
    school: `${user.school} · ${user.occupation}`,
    location: user.location,
    verify: user.verify,
    tags: user.introList?.map(item => ({ icon: item.icon, text: item.text })) || [],
    bio: user.about ? [user.about] : [],
    photos: user.photoCards?.map(card => card.image) || [],
    basicInfo: user.basicInfo?.map(item => ({ icon: item.icon, label: item.label, value: item.value })) || [],
    detailInfo: user.detailInfo?.map(item => ({ icon: item.icon, label: item.label, value: item.value })) || [],
    qaList: user.qaCards?.map((qa, index) => ({
      id: index,
      question: qa.question,
      answer: qa.answer,
      images: []
    })) || [],
    moments: user.moments?.map(m => ({
      id: m.id,
      content: m.content,
      images: m.images,
      likes: m.likes,
      comments: m.comments
    })) || []
  }
  
  // 同时存储到sessionStorage，确保数据不丢失
  sessionStorage.setItem(`match_user_${user.id}`, JSON.stringify(profileData))
  
  router.push({
    path: `/user/${user.id}`,
    query: { source: 'match' },
    state: { userData: profileData }
  })
}

const unlockUser = () => {
  if (selectedUser.value) {
    // 转换数据格式以匹配UserProfile页面
    const profileData = {
      id: selectedUser.value.id,
      nickname: selectedUser.value.nickname || selectedUser.value.name,
      avatar: selectedUser.value.avatar,
      age: selectedUser.value.age,
      school: `${selectedUser.value.school} · ${selectedUser.value.occupation}`,
      location: selectedUser.value.location,
      verify: selectedUser.value.verify,
      tags: selectedUser.value.introList?.map(item => ({ icon: item.icon, text: item.text })) || [],
      bio: selectedUser.value.about ? [selectedUser.value.about] : [],
      photos: selectedUser.value.photoCards?.map(card => card.image) || [],
      basicInfo: selectedUser.value.basicInfo?.map(item => ({ icon: item.icon, label: item.label, value: item.value })) || [],
      detailInfo: selectedUser.value.detailInfo?.map(item => ({ icon: item.icon, label: item.label, value: item.value })) || [],
      qaList: selectedUser.value.qaCards?.map((qa, index) => ({
        id: index,
        question: qa.question,
        answer: qa.answer,
        images: []
      })) || [],
      moments: selectedUser.value.moments?.map(m => ({
        id: m.id,
        content: m.content,
        images: m.images,
        likes: m.likes,
        comments: m.comments
      })) || []
    }
    
    // 同时存储到sessionStorage，确保数据不丢失
    sessionStorage.setItem(`match_user_${selectedUser.value.id}`, JSON.stringify(profileData))
    
    router.push({
      path: `/user/${selectedUser.value.id}`,
      query: { source: 'match' },
      state: { userData: profileData }
    })
  }
  showUnlockModal.value = false
}

const selectMbti = (type: string) => {
  selectedMbti.value = type
  showMbtiFilter.value = false
  // 触发重新查询
  refetch()
}

const selectSort = (value: 'score' | 'age' | 'location') => {
  sortBy.value = value
  showSortOptions.value = false
  // 触发重新查询
  refetch()
}

// 无限滚动
const handleScroll = () => {
  if (!scrollContainer.value) return
  
  const { scrollTop, scrollHeight, clientHeight } = scrollContainer.value
  const threshold = 150 // 距离底部150px时触发加载
  
  if (scrollTop + clientHeight >= scrollHeight - threshold && hasNextPage.value && !isFetchingNextPage.value) {
    fetchNextPage()
  }
}

// 初始加载
onMounted(() => {
  if (matchUsers.value.length === 0 && !isLoading.value) {
    refetch()
  }
})

// 监听筛选变化
watch([selectedMbti, sortBy], () => {
  refetch()
})
</script>

<style scoped>
.match-users {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
}

.header-right {
  width: 36px;
}

/* 筛选栏 */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  padding: 6px 12px;
  background: #f5f5f5;
  border-radius: 16px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
}

.loading-text {
  font-size: 14px;
  color: #666;
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
}

.error-text {
  font-size: 14px;
  color: #666;
}

.retry-btn {
  padding: 10px 24px;
  background: #7c7cff;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
}

.empty-text {
  font-size: 14px;
  color: #999;
}

/* 用户列表 */
.users-list {
  padding: 12px;
  height: calc(100vh - 120px);
  overflow-y: auto;
}

.user-card {
  background: #e8f5e9;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 12px;
  transition: transform 0.2s ease;
}

.user-card:active {
  transform: scale(0.98);
}

.user-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.user-avatar {
  position: relative;
  width: 70px;
  height: 70px;
  flex-shrink: 0;
  cursor: pointer;
}

.user-avatar:active {
  transform: scale(0.95);
  opacity: 0.9;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.user-avatar img.blurred {
  filter: blur(6px);
}

.avatar-lock {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  pointer-events: none;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 12px;
  pointer-events: none;
}

.verified-badge {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 18px;
  height: 18px;
  background: #ff6b9d;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.user-meta {
  font-size: 13px;
  color: #666;
  margin-bottom: 2px;
}

.user-school {
  font-size: 12px;
  color: #999;
}

.match-score {
  text-align: center;
}

.match-score.excellent .score-number,
.match-score.good .score-number,
.match-score.normal .score-number,
.match-score.low .score-number {
  color: #000;
}

.score-number {
  font-size: 36px;
  font-weight: 700;
  color: #333;
  line-height: 1;
}

.score-unit {
  font-size: 14px;
  font-weight: 400;
}

.score-label {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

/* MBTI标签 */
.user-mbti {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.mbti-tag {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.user-tag {
  padding: 4px 12px;
  background: white;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
}

/* 引用 */
.user-quote {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
  font-style: italic;
}

/* 关于我 */
.user-about {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}

.about-label {
  color: #999;
}

.about-text {
  color: #666;
}

/* 查看主页 */
.view-profile {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

/* 加载更多 */
.loading-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  color: #999;
  font-size: 14px;
}

.no-more {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 14px;
}

/* 解锁弹窗 */
:deep(.unlock-dialog) {
  border-radius: 20px !important;
  overflow: hidden;
}

.unlock-simple {
  padding: 0;
  text-align: center;
  background: transparent;
}

.unlock-btn {
  width: 100%;
  padding: 16px 24px;
  background: #7c7cff;
  color: white;
  border: none;
  border-radius: 28px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 15px rgba(124, 124, 255, 0.4);
}

.unlock-btn:active {
  opacity: 0.9;
  transform: scale(0.98);
}

/* 筛选弹窗 */
.filter-card {
  padding: 20px;
}

.filter-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  text-align: center;
}

.mbti-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.mbti-option {
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  font-size: 13px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.mbti-option.active {
  background: #7c7cff;
  color: white;
  border-color: #7c7cff;
}

.clear-filter {
  width: 100%;
  padding: 12px;
  background: #f5f5f5;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
}

.sort-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sort-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
}

.sort-option.active {
  background: #f0f0ff;
}

.sort-option span {
  flex: 1;
  font-size: 14px;
  color: #333;
}
</style>
