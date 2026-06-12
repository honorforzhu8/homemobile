<template>
  <div class="publish-page">
    <!-- 顶部导航栏 -->
    <div class="publish-header">
      <button class="back-btn" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <span class="header-title">发布动态</span>
      <button
        class="publish-submit-btn"
        :class="{ active: canPublish }"
        :disabled="!canPublish"
        @click="handleSubmit"
      >
        发布
      </button>
    </div>

    <!-- 提示条 - 点击跳转脱单指引 -->
    <div v-if="showTip" class="tip-box">
      <span class="tip-close" @click.stop="hideTip">×</span>
      <span class="tip-text" @click="showGuide = true">听说这样发动态，脱单成功率大大提升哦</span>
      <span class="tip-arrow" @click="showGuide = true">›</span>
    </div>
    <div class="small-tip">添加不相关的话题可能会影响动态曝光哦</div>

    <!-- 内容编辑区 -->
    <div class="content-area">
      <!-- 文本输入 -->
      <textarea
        ref="textareaRef"
        v-model="content"
        placeholder="添加不相关的话题可能会影响动态曝光哦"
        class="content-input"
        maxlength="2000"
        @input="adjustHeight"
      ></textarea>

      <!-- 字数统计 -->
      <div v-if="content.length > 0" class="word-count" :class="{ warn: content.length > 1800 }">
        {{ content.length }}/2000
      </div>

      <!-- 图片预览区 -->
      <div v-if="images.length > 0" class="images-preview">
        <div
          v-for="(img, idx) in images"
          :key="idx"
          class="preview-item"
          :class="{ 'report-preview': isMbtiReport(img), 'small-preview': !isMbtiReport(img) }"
        >
          <img :src="img" class="preview-image" />
          <button class="remove-btn" @click="removeImage(idx)">×</button>
        </div>
        <div v-if="images.length < 9 && !isShareFromMbti" class="add-image-box small" @click="triggerUpload">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </div>
      </div>

      <!-- 无图片时大的添加框 -->
      <div v-if="images.length === 0" class="add-image-box large" @click="triggerUpload">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.8">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>

      <!-- 视频预览区 -->
      <div v-if="videos.length > 0" class="videos-preview">
        <div
          v-for="(video, idx) in videos"
          :key="idx"
          class="video-preview-item"
        >
          <video
            :src="video.url"
            class="preview-video"
            preload="metadata"
            playsinline
          />
          <div class="video-play-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <button class="remove-btn" @click="removeVideo(idx)">×</button>
        </div>
      </div>

      <!-- 热门话题横向滑动 -->
      <div class="hot-topics-scroll">
        <div
          v-for="topic in hotTopics"
          :key="topic.id"
          class="hot-topic-chip"
          :class="{ selected: isTopicSelected(topic) }"
          @click="toggleTopic(topic)"
        >
          # {{ topic.name }}
        </div>
      </div>

      <!-- 话题和权限行 -->
      <div class="topic-privacy-row">
        <div class="add-topic" @click="showTopicModal = true">
          <span class="add-topic-hash">#</span> 参与话题 ›
        </div>
        <div class="privacy-btn" @click="showPrivacyModal = true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:#888">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span>{{ currentPrivacy.label }}</span>
          <span class="privacy-arrow">›</span>
        </div>
      </div>
    </div>

    <!-- 底部工具栏 -->
    <div class="tool-bar">
      <button class="tool-icon" @click="triggerUpload" title="图片">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </button>
      <button class="tool-icon" title="视频" @click="triggerVideoUpload">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="2" y="6" width="14" height="13" rx="2"/>
          <path d="M16 10l5-3v10l-5-3V10z"/>
        </svg>
      </button>
      <button class="tool-icon" title="表情">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" stroke-width="3" stroke-linecap="round"/>
          <line x1="15" y1="9" x2="15.01" y2="9" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="find-partner-btn" @click="showPartnerModal = true">
        <span class="find-partner-da">Da</span>
        <span>找搭子</span>
      </div>
    </div>

    <!-- 隐藏的文件上传 - 图片 -->
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      multiple
      hidden
      @change="handleFileChange"
    />

    <!-- 隐藏的文件上传 - 视频 -->
    <input
      ref="videoInput"
      type="file"
      accept="video/*"
      hidden
      @change="handleVideoChange"
    />

    <!-- 遮罩层 -->
    <Transition name="fade">
      <div v-if="showPrivacyModal || showTopicModal || showPartnerModal" class="modal-mask" @click="closeAllModals"></div>
    </Transition>

    <!-- 权限选择弹窗 -->
    <Transition name="slide-up">
      <div v-if="showPrivacyModal" class="bottom-modal" @click.stop>
        <div class="modal-drag-bar"></div>
        <div class="modal-title-row">
          <span class="modal-title">谁可以看</span>
          <button class="modal-close-btn" @click="showPrivacyModal = false">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div
          v-for="item in privacyOptions"
          :key="item.value"
          class="privacy-item"
          :class="{ active: currentPrivacy.value === item.value }"
          @click="selectPrivacy(item)"
        >
          <div class="privacy-item-left">
            <span class="privacy-item-icon">{{ item.icon }}</span>
            <div>
              <div class="privacy-main-text">{{ item.label }}</div>
              <div class="privacy-sub-text">{{ item.sub }}</div>
            </div>
          </div>
          <span v-if="currentPrivacy.value === item.value" class="privacy-check">✓</span>
        </div>
        <div class="modal-safe-bottom"></div>
      </div>
    </Transition>

    <!-- 话题选择弹窗 -->
    <Transition name="slide-up">
      <div v-if="showTopicModal" class="bottom-modal topic-modal" @click.stop>
        <div class="modal-drag-bar"></div>
        <div class="modal-title-row">
          <span class="modal-title">选择参与话题</span>
          <button class="modal-close-btn" @click="showTopicModal = false">×</button>
        </div>
        <div class="topic-search">
          <input v-model="topicSearch" placeholder="搜索话题" class="topic-search-input" />
        </div>
        <div class="topic-items-list">
          <div
            v-for="topic in filteredTopics"
            :key="topic.id"
            class="topic-list-item"
            :class="{ selected: isTopicSelected(topic) }"
            @click="toggleTopic(topic)"
          >
            <div class="topic-list-left">
              <span class="topic-hash">#</span>
              <span class="topic-list-name">{{ topic.name }}</span>
            </div>
            <div class="topic-list-right">
              <span class="topic-count">{{ topic.count }} 参与</span>
              <span v-if="isTopicSelected(topic)" class="topic-selected-check">✓</span>
            </div>
          </div>
        </div>
        <div class="modal-safe-bottom"></div>
      </div>
    </Transition>

    <!-- 找搭子弹窗 -->
    <Transition name="fade">
      <div v-if="showPartnerModal" class="center-modal-wrap" @click="showPartnerModal = false">
        <div class="center-modal" @click.stop>
          <button class="partner-modal-close" @click="showPartnerModal = false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div class="partner-modal-header">
            <div class="partner-modal-title">选择搭子类型</div>
            <div class="partner-modal-subtitle">发布找搭子，遇见志趣相投的ta</div>
          </div>
          <div class="partner-grid">
            <div
              v-for="partner in partnerTypes"
              :key="partner.type"
              class="partner-item"
              :class="{ selected: selectedPartnerType === partner.type }"
              @click="selectPartnerType(partner.type)"
            >
              <div class="partner-emoji">{{ partner.icon }}</div>
              <div class="partner-label">{{ partner.type }}</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 脱单指引全屏页 -->
    <Transition name="slide-right">
      <div v-if="showGuide" class="guide-page">
        <!-- 指引顶部导航 -->
        <div class="publish-header">
          <button class="back-btn" @click="showGuide = false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span class="header-title">脱单指引</span>
          <div style="width: 36px;"></div>
        </div>

        <div class="guide-scroll">
          <!-- Banner -->
          <div class="guide-banner">
            <div class="guide-banner-emoji">💕</div>
            <div class="guide-banner-title">脱单指引</div>
            <div class="guide-banner-sub">让你的动态被更多人看见</div>
          </div>

          <!-- 卡片1 -->
          <div class="guide-card">
            <div class="guide-card-header">发布动态加速脱单</div>
            <div class="guide-card-content">
              发布动态<span class="guide-hl">分享日常</span>，可以获得<span class="guide-hl">更多来访</span><br />
              参与热门<span class="guide-hl">话题讨论</span>，表达观点获得<span class="guide-hl">更多曝光</span><br />
              优质动态有机会获得<span class="guide-hl">官方推荐</span>，提升你的<span class="guide-hl">脱单效率</span>
            </div>
          </div>

          <!-- 卡片2 -->
          <div class="guide-card">
            <div class="guide-card-header">优质动态更多流量</div>
            <div class="guide-card-content">
              <ol class="guide-ol">
                <li>发动态带上内容相符的<span class="guide-hl">话题</span></li>
                <li>图片及视频素材<span class="guide-hl">清晰</span>，丰富有趣</li>
                <li>文字表达<span class="guide-hl">流畅</span>，观点明确</li>
                <li>内容<span class="guide-hl">原创</span>，不复制搬运</li>
              </ol>
            </div>
          </div>

          <!-- 规范 -->
          <div class="guide-rule-section">
            <div class="guide-rule-title">动态发布基本规范</div>
            <div class="guide-rule-body">
              <p>（一）用户制作、评论、发布、传播的信息应符合法律法规、社会主义制度、国家利益、公民合法权益、社会公共秩序、道德风尚和信息真实性等要求，能够弘扬社会主义核心价值观，宣传优秀道德文化和时代精神，充分展现中华民族昂扬向上精神风貌，以及能够传递讲品味讲格调讲责任、讴歌真善美、促进团结稳定等良好品质或内容。</p>
              <p>（二）根据《网络信息内容生态治理规定》，平台可能采取删除违规内容、断开违规内容链接、暂停或终止违规用户账号功能、警告、封禁账号等方式，对以下违法、不良信息进行处理：</p>
              <ul class="guide-rule-list">
                <li>严禁包含危害国家政治安全的违法违规内容</li>
                <li>严禁包含涉黄赌毒、诈骗、传销等违反法律法规的内容</li>
                <li>严禁包含性或性暗示、性挑逗等内容</li>
                <li>严禁包含血腥、惊悚、残忍等致人心不适的内容</li>
                <li>严禁包含辱骂、恐吓、威胁、污蔑诽谤内容</li>
                <li>严禁包含骚扰、广告、恶意信息、诱骗信息</li>
                <li>严禁包含未经证实的谣言内容</li>
                <li>严禁包含炒作绯闻、丑闻、劣迹等内容</li>
                <li>严禁涉及他人隐私、个人信息或侵害他人合法权利</li>
              </ul>
              <a href="#" class="guide-rule-link">完整规范可查看《成家立业平台信息内容管理规范》</a>
            </div>
          </div>

          <div class="guide-footer-tip">请和我们共建真实、认真、温暖、友善的社区～</div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// ==================== 基础状态 ====================
const content = ref('')
const images = ref<string[]>([])
const videos = ref<{ url: string; thumbnail: string }[]>([])
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const videoInput = ref<HTMLInputElement | null>(null)

// ==================== 弹窗状态 ====================
const showPrivacyModal = ref(false)
const showTopicModal = ref(false)
const showPartnerModal = ref(false)
const showGuide = ref(false)
const showTip = ref(true)

const hideTip = () => {
  showTip.value = false
}

// ==================== 分享数据接收 ====================
onMounted(() => {
  // 加载草稿列表
  loadDraftsFromStorage()
  
  // 检查是否有从草稿箱传来的草稿数据
  const tempDraft = sessionStorage.getItem('temp_draft')
  if (tempDraft) {
    try {
      const draft = JSON.parse(tempDraft)
      content.value = draft.content
      images.value = [...draft.images]
      videos.value = [...draft.videos]
      selectedTopics.value = [...draft.topics]
      currentPrivacy.value = draft.privacy
      sessionStorage.removeItem('temp_draft')
      nextTick(() => adjustHeight())
    } catch (e) {
      console.error('加载草稿失败', e)
    }
    return
  }
  
  // 接收MBTI报告分享数据
  if (route.query.shareType === 'mbti') {
    const mbtiType = route.query.mbtiType || 'INTJ'
    const title = route.query.title || 'MBTI性格分析报告'
    
    // 自动填充分享内容
    content.value = `我的${mbtiType}性格分析结果：${title}。理性驱动、深度思考，追求逻辑自洽与内在秩序。内向专注、直觉敏锐，善于把握规律与趋势。想知道你是什么性格类型吗？快来测试一下吧！`
    
    // 自动选择话题
    if (!selectedTopics.value.some(t => t.id === 1)) {
      selectedTopics.value.push({ id: 1, name: '我喜欢一个人的表现' })
    }
    
    // 生成报告图片占位（实际项目中可以生成真实图片）
    images.value = [
      `data:image/svg+xml,${encodeURIComponent(generateMbtiReportSvg(mbtiType as string))}`
    ]
    
    // 调整文本框高度
    nextTick(() => adjustHeight())
  }
})

// ==================== 草稿箱 ====================
interface DraftItem {
  id: string
  content: string
  images: string[]
  videos: { url: string; thumbnail: string }[]
  topics: { id: number; name: string }[]
  privacy: { label: string; value: string; icon: string }
  time: number
}

const drafts = ref<DraftItem[]>([])

// 从 localStorage 加载草稿
const loadDraftsFromStorage = () => {
  try {
    const saved = localStorage.getItem('publish_drafts')
    if (saved) {
      drafts.value = JSON.parse(saved)
    }
  } catch (e) {
    console.error('加载草稿失败', e)
  }
}

// 保存草稿
const saveDraft = () => {
  if (!content.value.trim() && images.value.length === 0 && videos.value.length === 0) {
    alert('没有内容可保存')
    return
  }
  
  const newDraft = {
    id: Date.now().toString(),
    content: content.value,
    images: [...images.value],
    videos: [...videos.value],
    topics: [...selectedTopics.value],
    privacy: currentPrivacy.value,
    time: Date.now()
  }
  
  drafts.value.unshift(newDraft)
  localStorage.setItem('publish_drafts', JSON.stringify(drafts.value))
  alert('草稿已保存')
}

// 加载草稿到编辑器
const loadDraft = (draft: DraftItem) => {
  content.value = draft.content
  images.value = [...draft.images]
  videos.value = [...draft.videos]
  selectedTopics.value = [...draft.topics]
  currentPrivacy.value = draft.privacy
  showDraftModal.value = false
  nextTick(() => adjustHeight())
}

// 删除草稿
const deleteDraft = (index: number) => {
  if (confirm('确定删除这条草稿吗？')) {
    drafts.value.splice(index, 1)
    localStorage.setItem('publish_drafts', JSON.stringify(drafts.value))
  }
}

// 格式化时间
const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes === 0 ? '刚刚' : `${minutes}分钟前`
    }
    return `${hours}小时前`
  } else if (days === 1) {
    return '昨天'
  } else if (days < 7) {
    return `${days}天前`
  }
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

// 生成MBTI报告SVG图片
const generateMbtiReportSvg = (mbtiType: string) => {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#f0f4f8"/>
        <stop offset="100%" style="stop-color:#e8eef4"/>
      </linearGradient>
      <linearGradient id="btnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#5c6bc0"/>
        <stop offset="100%" style="stop-color:#3f51b5"/>
      </linearGradient>
    </defs>
    <rect width="400" height="600" fill="url(#bgGrad)"/>
    <rect x="20" y="20" width="360" height="560" rx="16" fill="white" opacity="0.95"/>
    <text x="200" y="80" text-anchor="middle" font-size="48" font-weight="bold" fill="#3f51b5">${mbtiType}</text>
    <text x="200" y="115" text-anchor="middle" font-size="14" fill="#7986cb">性格分析报告</text>
    <rect x="60" y="150" width="280" height="8" rx="4" fill="#e8eaf6"/>
    <rect x="60" y="150" width="266" height="8" rx="4" fill="#5c6bc0"/>
    <text x="80" y="190" font-size="13" fill="#666">I 内向 95%</text>
    <rect x="60" y="210" width="280" height="8" rx="4" fill="#e8eaf6"/>
    <rect x="60" y="210" width="168" height="8" rx="4" fill="#7986cb"/>
    <text x="80" y="250" font-size="13" fill="#666">N 直觉 60%</text>
    <rect x="60" y="270" width="280" height="8" rx="4" fill="#e8eaf6"/>
    <rect x="60" y="270" width="255" height="8" rx="4" fill="#5c6bc0"/>
    <text x="80" y="310" font-size="13" fill="#666">T 思考 91%</text>
    <rect x="60" y="330" width="280" height="8" rx="4" fill="#e8eaf6"/>
    <rect x="60" y="330" width="238" height="8" rx="4" fill="#7986cb"/>
    <text x="80" y="370" font-size="13" fill="#666">J 判断 85%</text>
    <rect x="40" y="420" width="320" height="100" rx="12" fill="#f8f9fb"/>
    <text x="55" y="450" font-size="12" fill="#333">核心性格内核</text>
    <text x="55" y="470" font-size="11" fill="#666" width="290">理性驱动的秩序构建者</text>
    <text x="55" y="490" font-size="11" fill="#666">厌恶混乱与无意义内耗</text>
    <rect x="40" y="540" width="320" height="1" fill="#e8eaf6"/>
    <text x="200" y="570" text-anchor="middle" font-size="11" fill="#999">成家立业 · 你的性格分析助手</text>
  </svg>`
}

// 判断是否为MBTI报告图片
const isMbtiReport = (img: string) => img.includes('data:image/svg+xml')

// 判断是否从MBTI分享跳转
const isShareFromMbti = computed(() => route.query.shareType === 'mbti')

// ==================== 话题 ====================
const topicSearch = ref('')
const selectedTopics = ref<{ id: number; name: string }[]>([])

// 热门话题横向滑动（取前几个）
const hotTopics = [
  { id: 1, name: '我喜欢一个人的表现', count: '3.1万' },
  { id: 2, name: '这样发帖包脱单的', count: '2.0万' },
  { id: 3, name: '我们会在春天相遇', count: '37.0万' },
  { id: 4, name: '今天起，用三观交朋友', count: '23.8万' },
  { id: 7, name: '我想以结婚为目的谈恋爱', count: '96.6万' },
]

const availableTopics = [
  { id: 1, name: '我喜欢一个人的表现', count: '3.1万' },
  { id: 2, name: '这样发帖包脱单的', count: '2.0万' },
  { id: 3, name: '我们会在春天相遇', count: '37.0万' },
  { id: 4, name: '今天起，用三观交朋友', count: '23.8万' },
  { id: 5, name: '今日咖啡打卡', count: '66' },
  { id: 6, name: '我的宇宙独一无二', count: '13.9万' },
  { id: 7, name: '我想以结婚为目的谈恋爱', count: '96.6万' },
  { id: 8, name: '在线找搭子', count: '97.8万' },
  { id: 9, name: '情感树洞', count: '52.4万' },
  { id: 10, name: '真诚交友帖', count: '45.2万' },
  { id: 11, name: '男生请回答', count: '284.2万' },
]

const filteredTopics = computed(() => {
  if (!topicSearch.value.trim()) return availableTopics
  return availableTopics.filter(t => t.name.includes(topicSearch.value.trim()))
})

const isTopicSelected = (topic: { id: number }) =>
  selectedTopics.value.some(t => t.id === topic.id)

const toggleTopic = (topic: { id: number; name: string }) => {
  const idx = selectedTopics.value.findIndex(t => t.id === topic.id)
  if (idx > -1) {
    selectedTopics.value.splice(idx, 1)
  } else {
    selectedTopics.value.push(topic)
  }
}

const removeTopic = (idx: number) => {
  selectedTopics.value.splice(idx, 1)
}

// ==================== 权限 ====================
const privacyOptions = [
  { value: 'public',    label: '公开',    icon: '🔓', sub: '所有人可见' },
  { value: 'unpaired',  label: '仅未配对', icon: '♡',  sub: '未配对的人可见' },
  { value: 'paired',    label: '仅配对',   icon: '💞', sub: '配对的人可见' },
  { value: 'private',   label: '私密',    icon: '🔒', sub: '仅自己可见' },
  { value: 'anonymous', label: '匿名',    icon: '🕶️', sub: '你的资料不对浏览者展示' },
]

const currentPrivacy = ref(privacyOptions[0])

const selectPrivacy = (item: typeof privacyOptions[0]) => {
  currentPrivacy.value = item
  showPrivacyModal.value = false
}

// ==================== 搭子 ====================
const selectedPartnerType = ref<string | null>(null)

const partnerTypes = [
  { type: '运动', icon: '🏸' },
  { type: '户外休闲', icon: '⛺' },
  { type: '美食探店', icon: '🍰' },
  { type: '游戏娱乐', icon: '🎮' },
  { type: '宠物', icon: '🐾' },
  { type: '旅行', icon: '🌴' },
  { type: '摄影', icon: '📷' },
  { type: '电影', icon: '🎬' },
  { type: '音乐', icon: '🎵' },
  { type: '学习备考', icon: '📖' },
  { type: '聊天', icon: '💬' },
  { type: '二次元', icon: '🌸' },
  { type: '其他', icon: '🔵' },
]

const selectPartnerType = (type: string) => {
  selectedPartnerType.value = type
  showPartnerModal.value = false
  if (!selectedTopics.value.some(t => t.name === '在线找搭子')) {
    selectedTopics.value.push({ id: 8, name: '在线找搭子' })
  }
}

// ==================== 图片 ====================
const triggerUpload = () => fileInput.value?.click()

const handleFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (!input.files) return
  Array.from(input.files).forEach(file => {
    if (images.value.length >= 9) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      if (ev.target?.result) images.value.push(ev.target.result as string)
    }
    reader.readAsDataURL(file)
  })
  input.value = ''
}

const removeImage = (idx: number) => images.value.splice(idx, 1)

// ==================== 视频 ====================
const triggerVideoUpload = () => videoInput.value?.click()

const handleVideoChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (!input.files || input.files.length === 0) return
  
  const file = input.files[0]
  const videoUrl = URL.createObjectURL(file)
  
  // 生成视频缩略图
  const video = document.createElement('video')
  video.src = videoUrl
  video.crossOrigin = 'anonymous'
  video.currentTime = 1 // 获取第1秒的画面作为封面
  
  video.onloadeddata = () => {
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth || 320
    canvas.height = video.videoHeight || 240
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, canvas.width, canvas.height)
    const thumbnail = canvas.toDataURL('image/jpeg', 0.8)
    
    videos.value.push({ url: videoUrl, thumbnail })
  }
  
  input.value = ''
}

const removeVideo = (idx: number) => {
  URL.revokeObjectURL(videos.value[idx].url)
  videos.value.splice(idx, 1)
}

// ==================== 文本高度自适应 ====================
const adjustHeight = () => {
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto'
      textareaRef.value.style.height = textareaRef.value.scrollHeight + 'px'
    }
  })
}

// ==================== 发布 ====================
const canPublish = computed(() => content.value.trim().length > 0 || images.value.length > 0 || videos.value.length > 0)

const handleSubmit = () => {
  if (!canPublish.value) return
  // TODO: 实际提交逻辑
  router.push('/community')
}

// ==================== 导航 ====================
const goBack = () => router.push('/community')

const closeAllModals = () => {
  showPrivacyModal.value = false
  showTopicModal.value = false
  showPartnerModal.value = false
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.publish-page {
  min-height: 100vh;
  background: #f7f8fa;
  display: flex;
  flex-direction: column;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  position: relative;
  overflow-x: hidden;
}

/* ========== 顶部导航 ========== */
.publish-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 50;
}

.back-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
  padding: 0;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #222;
}

.publish-submit-btn {
  padding: 7px 18px;
  background: #ddd;
  color: #999;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: not-allowed;
  transition: all 0.25s;
}

.publish-submit-btn.active {
  background: #07c160;
  color: #fff;
  cursor: pointer;
}

.publish-submit-btn.active:active {
  background: #06ad56;
}

/* ========== 提示条 ========== */
.tip-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #e8f7ee;
  padding: 10px 14px;
  cursor: pointer;
  margin: 0;
}

.tip-close {
  font-size: 15px;
  color: #009944;
  opacity: 0.7;
  flex-shrink: 0;
}

.tip-text {
  font-size: 13px;
  color: #009944;
  flex: 1;
}

.tip-arrow {
  font-size: 18px;
  color: #009944;
  font-weight: bold;
  flex-shrink: 0;
}

.small-tip {
  font-size: 12px;
  color: #bbb;
  padding: 5px 16px 6px;
  background: #fff;
}

/* ========== 编辑区 ========== */
.content-area {
  background: #fff;
  padding: 14px 16px;
  flex: 1;
}

.add-image-box {
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  background: #f7f8fa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

.add-image-box:hover {
  border-color: #bbb;
  background: #f0f1f3;
}

.add-image-box.large {
  width: 120px;
  height: 120px;
  margin-top: 12px;
  margin-bottom: 0;
}

.add-image-box.small {
  width: 72px;
  height: 72px;
}

.images-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.preview-item {
  position: relative;
}

.preview-item.small-preview {
  width: 72px;
  height: 72px;
}

.preview-item.report-preview {
  width: 33.33%;
  max-width: 93px;
  margin: 0;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  border: none;
  font-size: 13px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

/* ========== 视频预览 ========== */
.videos-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.video-preview-item {
  position: relative;
  width: 120px;
  height: 160px;
  border-radius: 8px;
  overflow: hidden;
  background: #000;
}

.preview-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.content-input {
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  color: #333;
  line-height: 1.7;
  resize: none;
  background: transparent;
  min-height: 80px;
  font-family: inherit;
}

.content-input::placeholder {
  color: #c8c8c8;
}

.word-count {
  text-align: right;
  font-size: 12px;
  color: #ccc;
  margin-top: 4px;
  margin-bottom: 10px;
}

.word-count.warn {
  color: #f96;
}

/* ========== 热门话题横滑 ========== */
.hot-topics-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 10px 0 4px;
  margin: 0 -16px;
  padding-left: 16px;
  padding-right: 16px;
}

.hot-topics-scroll::-webkit-scrollbar {
  display: none;
}

.hot-topic-chip {
  flex-shrink: 0;
  padding: 5px 12px;
  border-radius: 16px;
  font-size: 13px;
  color: #555;
  background: #f4f4f6;
  border: 1px solid #eee;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}

.hot-topic-chip.selected {
  background: #1677ff;
  color: #fff;
  border-color: #1677ff;
}

/* ========== 话题 & 权限行 ========== */
.topic-privacy-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #f2f2f2;
}

.add-topic {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  font-weight: 500;
}

.add-topic-hash {
  color: #1677ff;
  font-weight: 700;
  font-size: 15px;
}

.privacy-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.privacy-arrow {
  font-size: 16px;
  color: #aaa;
}

/* ========== 底部工具栏 ========== */
.tool-bar {
  background: #fff;
  padding: 10px 16px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 20px;
  position: sticky;
  bottom: 0;
  z-index: 40;
}

.tool-icon {
  background: none;
  border: none;
  color: #555;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: color 0.15s;
}

.tool-icon:hover {
  color: #222;
}

.find-partner-btn {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  background: #00b578;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 6px 14px;
  border-radius: 20px;
  transition: background 0.15s;
}

.find-partner-btn:hover {
  background: #009966;
}

.find-partner-da {
  font-style: italic;
  font-size: 15px;
  font-weight: 700;
}

/* ========== 遮罩 ========== */
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 100;
}

/* ========== 底部弹窗 ========== */
.bottom-modal {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  border-radius: 16px 16px 0 0;
  z-index: 110;
  padding-bottom: env(safe-area-inset-bottom);
}

.modal-drag-bar {
  width: 36px;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  margin: 10px auto 0;
}

.modal-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px 12px;
  border-bottom: 1px solid #f5f5f5;
}

.modal-title {
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.modal-close-btn {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  line-height: 1;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.modal-close-btn:hover {
  background: #f5f5f5;
  color: #666;
}

.modal-safe-bottom {
  height: 12px;
}

/* ========== 权限弹窗 ========== */
.privacy-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid #f8f8f8;
  cursor: pointer;
  transition: background 0.15s;
}

.privacy-item:hover {
  background: #fafafa;
}

.privacy-item:last-of-type {
  border-bottom: none;
}

.privacy-item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.privacy-item-icon {
  font-size: 20px;
  width: 28px;
  text-align: center;
}

.privacy-main-text {
  font-size: 15px;
  color: #222;
  font-weight: 500;
}

.privacy-sub-text {
  font-size: 12px;
  color: #aaa;
  margin-top: 2px;
}

.privacy-check {
  color: #07c160;
  font-size: 18px;
  font-weight: bold;
}

/* ========== 话题弹窗 ========== */
.topic-modal {
  max-height: 70vh;
  display: flex;
  flex-direction: column;
}

.topic-search {
  padding: 10px 16px;
  border-bottom: 1px solid #f5f5f5;
}

.topic-search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #eee;
  border-radius: 20px;
  font-size: 14px;
  background: #f8f8f8;
  outline: none;
  color: #333;
}

.topic-items-list {
  overflow-y: auto;
  flex: 1;
}

.topic-list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 13px 20px;
  border-bottom: 1px solid #f8f8f8;
  cursor: pointer;
  transition: background 0.15s;
}

.topic-list-item:hover {
  background: #fafafa;
}

.topic-list-item.selected {
  background: #f0f6ff;
}

.topic-list-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.topic-hash {
  color: #1677ff;
  font-weight: bold;
  font-size: 15px;
}

.topic-list-name {
  font-size: 15px;
  color: #333;
}

.topic-list-item.selected .topic-list-name {
  color: #1677ff;
}

.topic-list-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.topic-count {
  font-size: 13px;
  color: #aaa;
}

.topic-selected-check {
  color: #07c160;
  font-weight: bold;
  font-size: 16px;
}

/* ========== 搭子弹窗（居中） ========== */
.center-modal-wrap {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 110;
  padding: 20px;
}

.center-modal {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 24px 20px;
  width: 100%;
  max-width: 380px;
  max-height: 80vh;
  overflow-y: auto;
}

.partner-modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
  transition: all 0.2s;
  padding: 0;
}

.partner-modal-close:hover {
  background: #e8e8e8;
  color: #666;
}

.partner-modal-header {
  text-align: center;
  margin-bottom: 20px;
  padding-top: 8px;
}

.partner-modal-title {
  font-size: 18px;
  font-weight: 700;
  color: #222;
  margin-bottom: 4px;
}

.partner-modal-subtitle {
  font-size: 13px;
  color: #aaa;
}

.partner-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.partner-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 8px;
  border-radius: 10px;
  background: #f8f8f8;
  cursor: pointer;
  transition: all 0.2s;
}

.partner-item:hover {
  background: #f0f0f0;
}

.partner-item.selected {
  background: #e8f0fe;
  border: 1.5px solid #1677ff;
}

.partner-emoji {
  font-size: 28px;
  margin-bottom: 6px;
}

.partner-label {
  font-size: 13px;
  color: #333;
}

/* ========== 脱单指引页 ========== */
.guide-page {
  position: fixed;
  inset: 0;
  background: #fff9e8;
  z-index: 200;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.guide-page .publish-header {
  background: #fff;
}

.guide-scroll {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 30px;
}

.guide-banner {
  text-align: center;
  padding: 28px 20px 20px;
}

.guide-banner-emoji {
  font-size: 40px;
  margin-bottom: 10px;
}

.guide-banner-title {
  font-size: 28px;
  font-weight: 800;
  color: #333;
  letter-spacing: 6px;
}

.guide-banner-sub {
  font-size: 14px;
  color: #999;
  margin-top: 8px;
}

.guide-card {
  margin: 0 14px 18px;
  background: #fff;
  border-radius: 12px;
  border: 2px solid #e0c080;
  overflow: hidden;
}

.guide-card-header {
  background: #222;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  padding: 10px 16px;
}

.guide-card-content {
  padding: 14px 16px;
  font-size: 15px;
  line-height: 1.9;
  color: #444;
}

.guide-ol {
  margin: 0;
  padding-left: 20px;
}

.guide-ol li {
  margin-bottom: 6px;
}

.guide-hl {
  color: #009966;
  font-weight: 700;
}

.guide-rule-section {
  margin: 0 14px;
}

.guide-rule-title {
  font-size: 17px;
  font-weight: 700;
  color: #333;
  padding-bottom: 10px;
  border-bottom: 2px solid #e0c080;
  margin-bottom: 14px;
}

.guide-rule-body {
  font-size: 14px;
  color: #444;
  line-height: 1.7;
}

.guide-rule-body p {
  margin-bottom: 14px;
}

.guide-rule-list {
  padding-left: 20px;
  margin-bottom: 16px;
}

.guide-rule-list li {
  margin-bottom: 10px;
  list-style-type: disc;
}

.guide-rule-link {
  color: #e6a86e;
  text-decoration: underline;
  font-size: 14px;
  display: block;
  margin-bottom: 16px;
}

.guide-footer-tip {
  text-align: center;
  font-size: 13px;
  color: #999;
  padding: 16px;
  border-top: 1px solid #e0c080;
  margin: 16px 14px 0;
}

/* ========== 动画 ========== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease;
}

.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

/* ========== 顶部导航栏按钮组 ========== */
.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

</style>
