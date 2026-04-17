/**
 * src/views/CareerUserProfile.vue
 * 择业用户个人主页 - 与 UserProfile.vue (source=community) 保持一致的信息结构、吸顶导航和视觉风格
 */
<template>
  <div class="career-user-profile">
    <!-- 吸顶导航栏（滚动超过20px显示） -->
    <div v-if="isCompactNav && user" class="sticky-nav">
      <button class="sticky-back" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="sticky-user-info">
        <img :src="user.avatar" class="sticky-avatar" />
        <span class="sticky-nickname">{{ user.nickname }}</span>
      </div>
      <button class="sticky-more" @click="showMoreModal = true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="5" r="2"/>
          <circle cx="12" cy="12" r="2"/>
          <circle cx="12" cy="19" r="2"/>
        </svg>
      </button>
    </div>

    <!-- 吸顶 Tab 栏 -->
    <div v-if="isCompactNav && user" class="sticky-tabs">
      <div class="sticky-tab" :class="{ active: activeTab === 'about' }" @click="goToAboutMe">关于我</div>
      <div class="sticky-tab" :class="{ active: activeTab === 'moments' }" @click="goToMyMoments">
        动态
        <span v-if="adaptedUser?.moments?.length" class="sticky-tab-badge">{{ adaptedUser.moments.length }}</span>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>加载中...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <p>加载失败，请稍后重试</p>
      <button @click="$router.back()">返回</button>
    </div>

    <div class="profile-content" :class="{ 'profile-content-compact': isCompactNav }" v-else-if="user && adaptedUser">
      <!-- ===== 用户信息卡片 ===== -->
      <div class="user-info-card">
        <div class="user-info-main">
          <img :src="user.avatar" class="user-info-avatar" @click="showAvatarViewer = true" />
          <div class="user-info-right">
            <div class="user-info-top">
              <span class="user-info-nickname">{{ user.nickname }}</span>
              <div class="user-cert-badge" v-if="user.isVerified">
                <svg class="cert-icon" width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>{{ user.verifiedType }}</span>
              </div>
            </div>
            <div class="user-info-bottom">
              <span class="user-info-detail">{{ user.age }}岁 · {{ adaptedUser.school || user.school || '' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== 个性标签区域 ===== -->
      <div class="profile-tags-section" v-if="adaptedUser.tags?.length">
        <div class="profile-tags-row">
          <div v-for="(tag, index) in adaptedUser.tags.slice(0, 5)" :key="index" class="profile-tag">
            <span v-if="tag.icon" class="tag-icon">{{ tag.icon }}</span>
            <span>{{ tag.text }}</span>
          </div>
        </div>
      </div>

      <!-- ===== 个人简介 (introList) ===== -->
      <div class="profile-bio-section" v-if="adaptedUser.introList?.length">
        <div class="bio-list">
          <div v-for="(item, index) in adaptedUser.introList" :key="index" class="bio-item">
            <span v-if="item.icon" class="bio-item-icon">{{ item.icon }}</span>
            <span class="bio-item-text">{{ item.text }}</span>
          </div>
        </div>
        <button class="bio-yo-btn" @click="openWhisperCard('bio')">yo</button>
      </div>

      <!-- ===== 照片卡片（交错排列） ===== -->
      <template v-for="(photo, index) in adaptedUser.photoCards" :key="photo.id">
        <div class="photo-card" v-if="photo">
          <img :src="photo.image" class="photo-large" />
          <button class="qa-yo-btn" :class="index % 2 === 0 ? '' : 'qa-yo-btn-right'" @click="openWhisperCard('photo' + index)">yo</button>
        </div>

        <!-- Q&A 卡片（在照片1和照片3之后插入） -->
        <div v-if="(index === 0 || index === 2) && adaptedUser.qaList?.[index === 0 ? 0 : 1]" class="section-card qa-card">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ adaptedUser.qaList[index === 0 ? 0 : 1].question }}</div>
            <div class="qa-answer-simple">{{ adaptedUser.qaList[index === 0 ? 0 : 1].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa' + (index === 0 ? 0 : 1))">yo</button>
        </div>

        <!-- Q&A 卡片2和3 在照片5之后插入（如果有更多） -->
        <div v-if="index === 4 && adaptedUser.qaList?.[2]" class="section-card qa-card">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ adaptedUser.qaList[2].question }}</div>
            <div class="qa-answer-simple">{{ adaptedUser.qaList[2].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa2')">yo</button>
        </div>
        <div v-if="index === 4 && adaptedUser.qaList?.[3]" class="section-card qa-card">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ adaptedUser.qaList[3].question }}</div>
            <div class="qa-answer-simple">{{ adaptedUser.qaList[3].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa3')">yo</button>
        </div>
      </template>

      <!-- ===== 基础资料 ===== -->
      <div class="section-card" v-if="adaptedUser.basicInfo?.length">
        <div class="section-header-row">
          <span class="section-title">基础资料</span>
        </div>
        <div class="basic-info-list">
          <div v-for="(item, index) in adaptedUser.basicInfo" :key="index" class="basic-info-pill">
            <span v-if="item.icon" class="basic-info-icon">{{ item.icon }}</span>
            <span class="basic-info-text">{{ item.value }}</span>
          </div>
        </div>
      </div>

      <!-- ===== 我的认证 ===== -->
      <div class="section-card" v-if="user.isVerified">
        <div class="section-header-row">
          <span class="section-title">我的认证</span>
        </div>
        <div class="cert-list-row" style="cursor:pointer" @click="showCertModal = true">
          <div class="cert-pill certified">
            <svg class="cert-icon" width="14" height="14" viewBox="0 0 24 24" fill="#07c160">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <svg class="cert-check-inline" width="12" height="12" viewBox="0 0 24 24" fill="#07c160">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            <span class="cert-name-text">{{ user.verifiedType }}</span>
          </div>
        </div>
      </div>

      <!-- ===== MBTI 魂韵测试 ===== -->
      <div class="section-card mbti-card" v-if="adaptedUser.mbti">
        <div class="section-header-row">
          <span class="section-title">魂韵测试</span>
          <span class="section-link">揭秘你们的合拍度 ></span>
        </div>
        <div class="mbti-bubbles">
          <div class="bubble bubble-pink"></div>
          <div class="bubble bubble-blue"></div>
          <div class="bubble bubble-yellow"></div>
          <div class="bubble bubble-green"></div>
          <div class="mbti-center-new">
            <div class="mbti-label-small">MBTI类型</div>
            <div class="mbti-result">{{ adaptedUser.mbti }} {{ adaptedUser.mbtiTitle }}</div>
          </div>
        </div>
        <button class="qa-yo-btn mbti-yo-btn" @click="openWhisperCard('mbti')">yo</button>
      </div>

      <!-- ===== 我的动态 ===== -->
      <div class="section-card moments-card" v-if="adaptedUser.moments?.length">
        <div class="section-header-row moments-header">
          <span class="section-title moments-title">我的动态<span class="moment-count-badge">{{ adaptedUser.moments.length }}</span></span>
        </div>
        <div class="moments-preview-list">
          <div v-for="(moment, index) in adaptedUser.moments" :key="index" class="moment-preview-item">
            <div class="moment-header">
              <img :src="user.avatar" class="moment-avatar" />
              <span class="moment-nickname">{{ user.nickname }}</span>
            </div>
            <div class="moment-content-text" @click="goToPostDetail(moment.id)">{{ moment.content }}</div>
            <div class="moment-media" v-if="moment.img" @click="goToPostDetail(moment.id)">
              <img :src="moment.img" class="media-image" />
            </div>
            <div class="moment-actions">
              <div class="btn-group-left">
                <span class="yo-text-btn" @click="openPrivateModal">yo</span>
                <span class="message-text-btn" @click="openPrivateModal">私信</span>
              </div>
              <div class="action-btn-group">
                <button class="action-btn comment-btn" @click="goToPostDetail(moment.id)">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  <span class="action-count">{{ moment.comments || 3 }}</span>
                </button>
                <button class="action-btn like-circle-btn" :class="{ liked: moment.isLiked }" @click="handleLikeMoment">
                  <div class="circle-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  <span class="action-count">{{ moment.likes || 19 }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== IP所属地 ===== -->
      <div class="section-card ip-location-card" v-if="adaptedUser.ipCity">
        <div class="section-header-row ip-title-row">
          <span class="section-title">IP所属地</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" class="ip-info-icon">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 7v6M12 17h.01" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="ip-location-map">
          <div class="map-bg"></div>
          <div class="location-marker">
            <svg width="32" height="40" viewBox="0 0 24 24" fill="#07c160">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span class="location-name">{{ adaptedUser.ipCity }}</span>
          </div>
        </div>
      </div>

      <!-- 底部占位 -->
      <div class="bottom-spacer"></div>
    </div>

    <!-- 认证详情弹窗 -->
    <div class="cert-modal-overlay" v-if="showCertModal" @click="showCertModal = false">
      <div class="cert-modal-sheet" @click.stop>
        <!-- 顶部用户信息 -->
        <div class="cert-modal-header">
          <div class="cert-modal-bg-check">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="12" fill="rgba(7,193,96,0.08)"/>
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="rgba(7,193,96,0.2)"/>
            </svg>
          </div>
          <div class="cert-modal-user-row">
            <img class="cert-modal-avatar" :src="user?.avatar" :alt="user?.nickname" />
            <div class="cert-modal-user-info">
              <div class="cert-modal-name">
                {{ user?.nickname }}
                <span class="cert-modal-heart">🩷</span>
              </div>
              <div class="cert-modal-title-text">
                <strong>已通过认证</strong>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" style="margin-left:4px;vertical-align:middle;flex-shrink:0">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 7v6M12 17h.01" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- 认证列表 -->
        <div class="cert-modal-list">
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="9" cy="10" r="2"/>
                  <path d="M5 19c0-2.2 1.8-4 4-4h2"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">{{ user?.verifiedType || '身份认证' }}</div>
                <div class="cert-modal-item-desc">认证方式：平台审核验证</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
          <div class="cert-modal-divider"></div>

          <div class="cert-modal-item" v-if="user?.school">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">学历已认证</div>
                <div class="cert-modal-item-desc">{{ user.school }}</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
        </div>

        <div class="cert-modal-footer">
          <button class="cert-modal-confirm-btn" @click="showCertModal = false">我知道了</button>
        </div>
      </div>
    </div>

    <!-- 更多操作弹窗 -->
    <MoreActionsModal
      v-model="showMoreModal"
      @share="handleShare"
      @follow="handleFollow"
      @like="handleUnlike"
      @report="handleReport"
    />

    <!-- 悄悄话弹窗（NoteMessageModal） -->
    <NoteMessageModal
      v-model:visible="showWhisperModal"
      :cards="whisperCards"
      :initial-index="whisperInitialIndex"
      :placeholder="'看了你的内容，感觉你是个很专业的人，交个朋友吧！'"
      @send="onWhisperSend"
      @openVipModal="onOpenVipModal"
    />

    <!-- 私信弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showPrivateModal"
      :user="user ? { nickname: user.name || user.nickname, avatar: user.avatar, age: user.age, occupation: user.occupation } : null"
      :remaining-count="remainingWhisperCount"
      :placeholder="'发条消息给TA吧～'"
      @send="onPrivateSend"
    />

    <!-- 成家会员弹窗 -->
    <VipModal v-model="showVipModal" />

    <!-- 头像查看器 -->
    <div class="avatar-viewer-overlay" v-if="showAvatarViewer" @click="showAvatarViewer = false">
      <div class="avatar-viewer-content" @click.stop>
        <img :src="user?.avatar" class="avatar-large" />
      </div>
    </div>

    <!-- 底部固定操作栏 - 社区来源显示悄悄话按钮 -->
    <div class="bottom-action-bar">
      <template v-if="actionBarType === 'whisper'">
        <button class="action-btn whisper-btn-large" @click="openWhisperCard('photo0')">
          <span class="btn-icon">Yo</span>
          <span class="btn-text">悄悄话</span>
        </button>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import { useCareerUserDetail, type CareerUserInfo } from '@/api/careerPost'
import MoreActionsModal from '@/components/MoreActionsModal.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import NoteMessageModal from '@/components/NoteMessageModal.vue'
import VipModal from '@/components/VipModal.vue'

const route = useRoute()
const router = useRouter()
const { showToast } = useToast()

// ==================== 用户数据 ====================
const userId = computed(() => Number(route.params.id))
const { data: user, isLoading, error } = useCareerUserDetail(userId)

// 将 CareerUserInfo 转换为 UserProfile 页面所需的格式
const adaptedUser = computed(() => {
  if (!user.value) return null
  const u = user.value as any

  // 如果已经有扩展数据则直接使用
  return {
    ...u,
    // 确保 photoCards 存在（从 photos 格式转换）
    photoCards: u.photoCards || (u.photos || []).map((p: any, i: number) => ({
      id: p.id || i + 1,
      icon: ['😄', '🚴', '🏖️', '📷', '🎸', '🐾'][i] || '📷',
      title: p.caption || `照片${i + 1}`,
      image: p.url || '',
    })),
    // 确保 basicInfo 存在
    basicInfo: u.basicInfo || [
      ...(u.school ? [{ icon: '🎓', value: u.school }] : []),
      ...(u.city ? [{ icon: '📍', value: u.city }] : []),
      ...(u.occupation ? [{ icon: '💼', value: u.occupation }] : []),
    ],
    // school 使用扩展格式或原始值
    school: u.school || user.value?.school || '',
  }
})

// 底部操作栏场景类型（择业页面固定为 whisper）
const actionBarType = computed(() => {
  const source = route.query.source as string
  switch (source) {
    case 'featured':
    case 'mizhiyin':
      return 'heart'
    case 'ideal':
      return 'whisper-like'
    default:
      return 'whisper'  // 默认社区风格
  }
})

// ==================== 滚动吸顶效果（容器感知） ====================
const isCompactNav = ref(false)
const SCROLL_THRESHOLD = 20
const activeTab = ref<'about' | 'moments'>('about')

const handleScroll = () => {
  // 优先读取 .main-content 容器的 scrollTop（MobileLayout 内部滚动场景）
  const container = document.querySelector('.main-content') as HTMLElement | null
  const containerScrollTop = container?.scrollTop ?? 0
  // 兜底 window 滚动
  const windowScrollTop = window.pageYOffset || document.documentElement.scrollTop
  const scrollTop = Math.max(containerScrollTop, windowScrollTop)
  isCompactNav.value = scrollTop > SCROLL_THRESHOLD
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  const container = document.querySelector('.main-content') as HTMLElement | null
  if (container) {
    container.addEventListener('scroll', handleScroll, { passive: true })
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  const container = document.querySelector('.main-content') as HTMLElement | null
  if (container) {
    container.removeEventListener('scroll', handleScroll)
  }
})

// ==================== 弹窗状态 ====================
const showMoreModal = ref(false)
const showWhisperModal = ref(false)
const showPrivateModal = ref(false)
const showVipModal = ref(false)
const showCertModal = ref(false)
const showAvatarViewer = ref(false)

// ==================== 悄悄话相关 ====================
const remainingWhisperCount = ref(1)
const whisperInitialIndex = ref(0)

// 悄悄话弹窗卡片列表（按页面顺序排列）
const whisperCards = computed(() => {
  if (!adaptedUser.value) return []
  const cards: any[] = []
  // 照片卡片
  ;(adaptedUser.value.photoCards || []).forEach((p: any, i: number) => {
    cards.push({ type: 'photo', url: p.image, _id: 'photo' + i })
  })
  // Q&A 卡片
  ;(adaptedUser.value.qaList || []).forEach((q: any, i: number) => {
    cards.push({ type: 'qa', title: q.question, subtitle: q.answer, _id: 'qa' + i })
  })
  // MBTI
  if (adaptedUser.value.mbti) {
    cards.push({ type: 'mbti', title: adaptedUser.value.mbti, subtitle: adaptedUser.value.mbtiTitle, _id: 'mbti' })
  }
  return cards
})

const getWhisperCardIndex = (id: string): number => {
  return whisperCards.value.findIndex(c => c._id === id)
}

const openWhisperCard = (id: string) => {
  const index = getWhisperCardIndex(id)
  if (index < 0) return
  whisperInitialIndex.value = index
  showWhisperModal.value = true
}

// ==================== 导航操作 ====================
const goBack = () => {
  router.back()
}

// 滚动到关于我区块
const goToAboutMe = () => {
  activeTab.value = 'about'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 滚动到动态区块
const goToMyMoments = () => {
  activeTab.value = 'moments'
  const momentsSection = document.querySelector('.moments-card')
  if (momentsSection) {
    const navHeight = 100
    const elementPosition = momentsSection.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - navHeight
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
  }
}

const goToPostDetail = (postId?: number) => {
  if (postId && postId > 0) {
    router.push(`/career/post/${postId}`)
  } else {
    showToast('该动态暂无详情')
  }
}

// ==================== 操作回调 ====================
const openPrivateModal = () => {
  showPrivateModal.value = true
}

const handleShare = () => showToast('分享功能开发中')
const handleFollow = () => {
  if (user.value) {
    user.value.isFollowing = !user.value.isFollowing
    showToast(user.value.isFollowing ? '关注成功' : '已取消关注')
  }
}
const handleUnlike = (reason?: string) => {
  showToast(`已取消喜欢：${reason || '未选择原因'}`)
}
const handleReport = () => showToast('举报功能开发中')
const handleLikeMoment = () => showToast('点赞成功')

// 发送私信
const onPrivateSend = (content: string) => {
  showToast(`消息已发送: ${content}`)
  showPrivateModal.value = false
}

// 发送悄悄话
const onWhisperSend = (content: string, _cardIndex: number) => {
  if (remainingWhisperCount.value <= 0) {
    showToast('今日悄悄话已用完')
    return
  }
  showToast(`Yo！已发送: ${content}`)
  remainingWhisperCount.value--
  showWhisperModal.value = false
}

const onOpenVipModal = () => {
  showVipModal.value = true
}
</script>

<style scoped>
/* ===== 页面根容器 ===== */
.career-user-profile {
  min-height: 100vh;
  background: #f5f5f5;
}

/* ===== 吸顶导航栏 ===== */
.sticky-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 8px;
  z-index: 100;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.sticky-back {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
}

.sticky-user-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 4px;
}

.sticky-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.sticky-nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.sticky-more {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
}

/* ===== 吸顶 Tab 栏 ===== */
.sticky-tabs {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  z-index: 99;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.sticky-tab {
  flex: 1;
  text-align: center;
  font-size: 15px;
  color: #999;
  cursor: pointer;
  position: relative;
  padding: 12px 0;
}

.sticky-tab.active {
  color: #333;
  font-weight: 600;
}

.sticky-tab.active::after {
  content: '';
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: linear-gradient(135deg, #07c160, #10b981);
  border-radius: 2px;
}

.sticky-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #ff4757;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  border-radius: 8px;
  margin-left: 2px;
}

/* ===== 内容区域 ===== */
.profile-content {
  padding-top: 0px;
  padding-bottom: 80px;
  transition: padding-top 0.2s;
}

.profile-content.profile-content-compact {
  padding-top: 100px;
}

/* ===== 用户信息卡片 ===== */
.user-info-card {
  margin: 16px;
  padding: 16px;
  background: url('https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop') center/cover no-repeat;
  border-radius: 16px;
  position: relative;
  z-index: 1;
}

.user-info-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.75);
  border-radius: 16px;
  z-index: -1;
}

.user-info-main {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.user-info-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid #fff;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.user-info-right {
  flex: 1;
  padding-top: 8px;
}

.user-info-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.user-info-nickname {
  font-size: 22px;
  font-weight: 600;
  color: #333;
}

.user-cert-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.cert-icon {
  width: 14px;
  height: 14px;
}

.user-info-bottom {
  display: flex;
  align-items: center;
}

.user-info-detail {
  font-size: 14px;
  color: #666;
  background: rgba(255, 255, 255, 0.7);
  padding: 6px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* ===== 个性标签区域 ===== */
.profile-tags-section {
  margin: 0 16px;
}

.profile-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.profile-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: white;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.tag-icon {
  font-size: 14px;
}

/* ===== 个人简介 ===== */
.profile-bio-section {
  margin: 16px;
  padding: 16px;
  background: white;
  border-radius: 16px;
  position: relative;
}

.bio-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bio-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.bio-item-icon {
  flex-shrink: 0;
  font-size: 14px;
}

.bio-item-text {
  flex: 1;
}

.bio-yo-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #8b7ad8;
  border: none;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 122, 216, 0.4);
  transition: all 0.2s ease;
}

.bio-yo-btn:hover { background: #7a6ac5; transform: scale(1.08); }

/* ===== 照片卡片 ===== */
.photo-card {
  margin: 16px;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: white;
}

.photo-large {
  width: 100%;
  height: auto;
  min-height: 300px;
  object-fit: cover;
  display: block;
}

/* ===== yo 按钮 ===== */
.qa-yo-btn {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #8b7ad8;
  border: none;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 122, 216, 0.4);
  transition: all 0.2s ease;
}
.qa-yo-btn:hover { background: #7a6ac5; transform: scale(1.08); }
.qa-yo-btn:active { transform: scale(0.95); }
.qa-yo-btn-right { position: absolute; bottom: 12px; right: 12px; }
.mbti-yo-btn { position: absolute; bottom: 24px; right: 16px; }

/* ===== 区块卡片 ===== */
.section-card {
  margin: 0 16px 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.section-link {
  font-size: 13px;
  color: #07c160;
}

/* ===== Q&A 卡片 ===== */
.qa-card {
  position: relative;
  padding-bottom: 60px;
}

.qa-simple { padding: 4px 0; }

.qa-question-simple {
  font-size: 13px;
  color: #999;
  margin-bottom: 6px;
}

.qa-answer-simple {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

/* ===== 基础资料列表 ===== */
.basic-info-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.basic-info-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #f8f8f8;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
}

.basic-info-icon { flex-shrink: 0; font-size: 14px; }
.basic-info-text { color: #333; }

/* ===== 认证列表 ===== */
.cert-list-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cert-pill {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 13px;
  color: #999;
}

.cert-pill.certified {
  background: #e8f5e9;
  color: #07c160;
}

.cert-name-text { margin-left: 2px; }
.cert-check-inline { flex-shrink: 0; }

/* ===== MBTI 魂韵测试 ===== */
.mbti-card {
  position: relative;
  padding-bottom: 24px;
}

.mbti-bubbles {
  position: relative;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bubble {
  position: absolute;
  border-radius: 50%;
}
.bubble-pink { width: 60px; height: 60px; background: rgba(255, 182, 193, 0.4); top: 10px; left: 20%; }
.bubble-blue { width: 40px; height: 40px; background: rgba(173, 216, 230, 0.5); top: 5px; right: 25%; }
.bubble-yellow { width: 50px; height: 50px; background: rgba(255, 223, 186, 0.5); bottom: 15px; left: 15%; }
.bubble-green { width: 70px; height: 70px; background: rgba(144, 238, 144, 0.3); bottom: 10px; right: 10%; }

.mbti-center-new {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c8f6e8 0%, #a8e6cf 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.mbti-label-small { font-size: 11px; color: #666; margin-bottom: 4px; }
.mbti-result { font-size: 16px; font-weight: 600; color: #2d6a4f; text-align: center; line-height: 1.3; }

/* ===== 动态 ===== */
.moments-card { padding-bottom: 16px; }

.moments-header { justify-content: flex-start; }
.moments-title { position: relative; display: inline-block; }

.moment-count-badge {
  position: absolute;
  top: -4px;
  right: -16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #ff4757;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  border-radius: 8px;
}

.moments-preview-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.moment-preview-item {
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}
.moment-preview-item:last-child { padding-bottom: 0; border-bottom: none; }

.moment-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.moment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.moment-nickname {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.moment-content-text {
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.5;
  cursor: pointer;
  white-space: pre-line;
}

.moment-media {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 8px;
  cursor: pointer;
}

.media-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.moment-actions {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding-top: 8px;
  width: 100%;
}

.btn-group-left {
  display: flex;
  align-items: center;
  gap: 1px;
  margin-right: 32px;
}

.action-btn-group {
  display: flex;
  align-items: center;
  gap: 32px;
}

.yo-text-btn {
  width: 18px; height: 18px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 9px;
  font-weight: 600;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
}

.message-text-btn {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
}

.comment-btn, .like-circle-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 16px;
  transition: all 0.2s;
}

.like-circle-btn .circle-icon {
  width: 24px; height: 24px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
.like-circle-btn.liked { color: #ff6b9d; }
.like-circle-btn.liked .circle-icon { border-color: #ff6b9d; background: rgba(255, 107, 157, 0.1); }

.action-count { color: inherit; font-size: 12px; font-weight: 500; }

/* ===== IP所属地 ===== */
.ip-location-card { margin-bottom: 20px; }
.ip-title-row { margin-bottom: 12px; }
.ip-info-icon { cursor: pointer; }

.ip-location-map { position: relative; }
.map-bg {
  height: 80px;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 12px;
}

.location-marker {
  position: absolute;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  display: flex; flex-direction: column; align-items: center; gap: 4px;
}
.location-name { font-size: 14px; color: #333; font-weight: 500; }

/* ===== 底部占位 ===== */
.bottom-spacer { height: 40px; }

/* ===== 加载 / 错误状态 ===== */
.loading-state, .error-state {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 60vh; gap: 16px; color: #999; font-size: 14px;
}

.loading-spinner {
  width: 40px; height: 40px;
  border: 3px solid #f3f3f3; border-top-color: #07c160;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.error-state button {
  margin-top: 16px;
  padding: 10px 24px;
  background: #07c160; color: white;
  border: none; border-radius: 20px; cursor: pointer;
}

/* ===== 认证详情弹窗 ===== */
.cert-modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
  display: flex; align-items: flex-end; justify-content: center;
}

.cert-modal-sheet {
  background: #fff;
  border-radius: 20px 20px 0 0;
  width: 100%; max-width: 480px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overflow: hidden;
  animation: slideUpSheet 0.28s ease;
}
@keyframes slideUpSheet { from { transform: translateY(100%); } to { transform: translateY(0); } }

.cert-modal-header {
  position: relative;
  padding: 24px 20px 16px;
  background: linear-gradient(160deg, #f0faf4 0%, #fff 60%);
  overflow: hidden;
}

.cert-modal-bg-check {
  position: absolute; right: -10px; top: -10px;
  opacity: 0.5; transform: scale(2.5);
}

.cert-modal-user-row {
  display: flex; align-items: center; gap: 12px;
  position: relative; z-index: 1;
}

.cert-modal-avatar {
  width: 50px; height: 50px; border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.cert-modal-user-info {
  display: flex; flex-direction: column; gap: 4px;
}

.cert-modal-name {
  font-size: 15px; color: #555;
  display: flex; align-items: center; gap: 4px;
}
.cert-modal-heart { font-size: 13px; }

.cert-modal-title-text {
  font-size: 20px; font-weight: 700; color: #1a1a1a;
  display: flex; align-items: center;
}

.cert-modal-list { padding: 0 20px; }

.cert-modal-item {
  display: flex; align-items: flex-start; justify-content: space-between;
  padding: 18px 0;
}

.cert-modal-item-left {
  display: flex; align-items: flex-start; gap: 14px; flex: 1;
}

.cert-modal-item-icon {
  position: relative;
  width: 40px; height: 40px;
  background: #f4fdf7; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.cert-modal-item-check {
  position: absolute; bottom: -3px; right: -3px;
  width: 14px; height: 14px; background: #07c160; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 1.5px solid #fff;
}

.cert-modal-item-info {
  display: flex; flex-direction: column; gap: 3px; padding-top: 2px;
}
.cert-modal-item-title { font-size: 16px; font-weight: 600; color: #1a1a1a; }
.cert-modal-item-desc { font-size: 13px; color: #888; line-height: 1.5; }

.cert-modal-item-score {
  display: flex; flex-direction: column; align-items: flex-end;
  flex-shrink: 0; padding-top: 2px;
}

.cert-score-row { display: flex; align-items: flex-end; line-height: 1; }
.cert-score-num { font-size: 32px; font-weight: 700; color: #07c160; }
.cert-score-unit { font-size: 16px; font-weight: 600; color: #07c160; line-height: 1; align-self: flex-end; margin-bottom: 4px; margin-left: 1px; }
.cert-score-label { font-size: 11px; color: #07c160; margin-top: 2px; text-align: right; }

.cert-modal-divider { height: 1px; background: #f0f0f0; margin: 0; }

.cert-modal-footer { padding: 16px 20px 24px; }

.cert-modal-confirm-btn {
  width: 100%; height: 50px;
  background: #07c160; color: #fff;
  font-size: 17px; font-weight: 600;
  border: none; border-radius: 100px; cursor: pointer;
  letter-spacing: 0.5px;
}

/* ===== 头像查看器 ===== */
.avatar-viewer-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.9);
  display: flex; align-items: center; justify-content: center;
  z-index: 1000;
}

.avatar-viewer-content { padding: 20px; }
.avatar-large { width: 280px; height: 280px; border-radius: 50%; object-fit: cover; }

/* ===== 底部操作栏 ===== */
.bottom-action-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: transparent; padding: 12px 16px;
  display: flex; justify-content: center;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
  z-index: 100;
}

.action-btn.whisper-btn-large {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  padding: 10px 32px;
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ae8 100%);
  color: white; border: none; border-radius: 24px;
  font-size: 14px; font-weight: 500; cursor: pointer;
  box-shadow: 0 3px 10px rgba(139,122,216,0.35);
}
.action-btn.whisper-btn-large:active { transform: scale(0.98); }

.btn-icon { font-size: 18px; }
.btn-text { font-weight: 600; }
</style>
