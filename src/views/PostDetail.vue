<template>
  <div class="post-detail-page">
    <!-- 顶部导航 -->
    <div class="detail-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <button
        class="follow-btn"
        :class="{ following: post?.isFollowing }"
        :disabled="isFollowing"
        @click="handleToggleFollow"
      >
        {{ post?.isFollowing ? '已关注' : '关注' }}
      </button>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <span>加载中...</span>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <span>加载失败</span>
      <button @click="handleRefetch">重试</button>
    </div>

    <!-- 帖子内容区域 - 精华帖卡片样式 -->
    <div v-else-if="post" class="post-content-area">
      <div class="featured-post-card">
        <!-- 头部信息 -->
        <div class="featured-post-header">
          <img :src="post.avatar" class="featured-post-avatar" />
          <div class="featured-post-user">
            <div class="featured-post-name">{{ post.nickname || post.author || '匿名用户' }}</div>
            <div class="featured-post-meta">{{ post.identity || post.userTitle || post.meta || '' }}</div>
          </div>
          <span v-if="post.isEssence" class="essence-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            精华
          </span>
        </div>
        <!-- 标题和内容 -->
        <div v-if="post.title" class="featured-post-title">{{ post.title }}</div>
        <div class="featured-post-content">{{ post.content ? post.content.replace(/@image:\S+/g, '') : '' }}</div>
        <!-- 帖子图片 -->
        <div v-if="post.images?.length" class="post-images">
          <div 
            v-for="(img, index) in post.images" 
            :key="index" 
            class="post-image-wrapper"
            :class="{ single: post.images.length === 1 }"
          >
            <img :src="img" class="post-image" @click="previewImage(index)" />
          </div>
        </div>
        <!-- 底部操作 -->
        <div class="featured-post-actions">
          <button class="featured-post-btn" @click="showToast('私信功能开发中')">
            <span class="yo-icon-small">yo</span>
            私信
          </button>
          <div class="featured-post-stats">
            <span class="stat-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              {{ post.comments || 0 }}
            </span>
            <span class="stat-item">
              <div class="circle-icon small">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                </svg>
              </div>
              {{ post.likes || 0 }}
            </span>
          </div>
        </div>
      </div>

      <!-- 发布时间和话题 -->
      <div class="post-footer">
        <span class="post-time">{{ post.activeStatus || '刚刚发布' }}</span>
        <div v-if="post.topic" class="post-topic">
          <span class="topic-tag"># {{ post.topic.name }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 点赞用户列表 -->
    <div class="likes-section-wrapper" v-if="likeUsers.length > 0">
      <div class="likes-section">
        <div class="like-avatars">
          <img v-for="(user, index) in likeUsers.slice(0, 3)" :key="index" :src="user.avatar" class="like-avatar" />
        </div>
        <span class="like-text">等 {{ post?.likes || 0 }} 人赞过</span>
      </div>
    </div>

    <!-- 评论区 -->
    <div class="comments-section" v-if="!isLoading">
      <div class="comments-header">
        <span class="comments-title">评论 {{ comments.length }}</span>
      </div>

      <div class="comments-list">
        <div v-for="comment in comments" :key="comment.id" class="comment-item">
          <img :src="comment.avatar" class="comment-avatar" @click.stop="goToUserProfile(comment.userId)" />
          <div class="comment-main">
            <div class="comment-user-info">
              <div class="comment-name-row">
                <span class="comment-name" @click="goToUserProfile(comment.userId)">{{ comment.nickname }}</span>
                <span v-if="comment.gender" class="gender-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" :fill="comment.gender === 'female' ? '#ff6b9d' : '#4a90d9'">
                    <path v-if="comment.gender === 'female'" d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                    <path v-else d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                  </svg>
                </span>
              </div>
              <div class="comment-meta">{{ comment.userMeta }}</div>
            </div>
            <div
              class="comment-content"
              @click.stop="onCommentClick(comment)"
            >{{ comment.content }}</div>
            <div class="comment-footer">
              <div class="comment-meta-left">
                <span class="comment-time">{{ comment.time }}</span>
                <button class="comment-reply-text" @click.stop="replyToComment(comment)">回复</button>
              </div>
              <button 
                class="comment-like-btn" 
                :class="{ liked: comment.isLiked }" 
                :disabled="isTogglingComment"
                @click="handleCommentLike(comment)"
              >
                <div class="circle-icon small" :class="{ liked: comment.isLiked }">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                  </svg>
                </div>
                <span v-if="comment.likes > 0" class="comment-like-count">{{ comment.likes }}</span>
              </button>
            </div>
            <!-- 回复数量 - 仅在有回复时显示 -->
            <div v-if="getSubReplies(comment.id).length > 0" class="comment-reply-count" @click="toggleReplyExpand(comment.id)">
              <span class="reply-count-text">共{{ getSubReplies(comment.id).length }}条回复</span>
              <svg 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#576b95" 
                stroke-width="2"
                :class="{ 'arrow-expanded': isReplyExpanded(comment.id) }"
                class="reply-arrow"
              >
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
            <!-- 子回复列表 -->
            <div v-if="isReplyExpanded(comment.id)" class="sub-replies-list">
              <div v-for="(reply, rIndex) in getSubReplies(comment.id)" :key="rIndex" class="sub-reply-item">
                <img :src="reply.avatar" class="sub-reply-avatar" @click="goToUserProfile(reply.userId)" />
                <div class="sub-reply-content">
                  <div class="sub-reply-header">
                    <span class="sub-reply-name" @click="goToUserProfile(reply.userId)">{{ reply.nickname }}</span>
                    <span v-if="reply.gender" class="gender-icon">
                      <svg width="10" height="10" viewBox="0 0 24 24" :fill="reply.gender === 'female' ? '#ff6b9d' : '#4a90d9'">
                        <path v-if="reply.gender === 'female'" d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                        <path v-else d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                      </svg>
                    </span>
                  </div>
                  <div class="sub-reply-text" @click.stop="onSubReplyClick(reply)">{{ reply.content }}</div>
                  <div class="sub-reply-footer">
                    <span class="sub-reply-time">{{ reply.time }}</span>
                    <span class="sub-reply-likes">{{ reply.likes }}赞</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-action-bar" v-if="post">
      <div class="action-main">
        <div class="input-wrapper" @click="openCommentModal">
          <input 
            ref="commentInput"
            v-model="commentText" 
            type="text" 
            placeholder="走心，说点好听的..."
            class="comment-input"
            readonly
          />
        </div>
        <!-- 私信按钮 -->
        <button class="action-btn private-msg-btn">
          <div class="action-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1.8">
              <circle cx="12" cy="12" r="10"/>
              <text x="12" y="16" text-anchor="middle" font-size="10" fill="#666" stroke="none">Yo</text>
            </svg>
          </div>
          <span class="action-label">私信</span>
        </button>
        <!-- 评论按钮 -->
        <button class="action-btn comment-count-btn" @click="scrollToComments">
          <div class="action-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1.8">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </div>
          <span class="action-label">{{ post.comments || 0 }}</span>
        </button>
        <!-- 点赞按钮 -->
        <button 
          class="action-btn like-count-btn" 
          :class="{ 'is-liked': post.isLiked }" 
          :disabled="isLiking"
          @click="handleToggleLike"
        >
          <div class="circle-icon" :class="{ liked: post.isLiked }">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
          </div>
          <span class="action-label" :class="{ 'is-liked': post.isLiked }">{{ post.likes || 0 }}</span>
        </button>
      </div>
    </div>

    <!-- 评论长按菜单 -->
    <div v-if="showContextMenu" class="comment-action-overlay" @click="hideContextMenu">
      <div class="comment-action-modal" @click.stop>
        <div class="modal-item" @click="contextMenuAction('reply')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <span>回复</span>
        </div>
        <div class="modal-item" @click="contextMenuAction('copy')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          <span>复制</span>
        </div>
        <div class="modal-item danger" @click="contextMenuAction('block')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
          <span>屏蔽该用户</span>
        </div>
        <div class="modal-item danger" @click="contextMenuAction('report')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
            <line x1="4" y1="22" x2="4" y2="15"/>
          </svg>
          <span>举报</span>
        </div>
        <div class="modal-cancel" @click="hideContextMenu">取消</div>
      </div>
    </div>

    <!-- 评论输入弹窗 -->
    <Teleport to="body">
      <!-- 隐藏的图片选择器 -->
      <input
        ref="imageInputRef"
        type="file"
        accept="image/*"
        style="display: none"
        @change="handleImageSelected"
      />

      <div v-if="showCommentModal" class="comment-modal-overlay" @click="closeCommentModal">
        <div class="comment-modal-container" @click.stop>
          <!-- 图片预览区 -->
          <div v-if="selectedImage" class="comment-image-preview">
            <img :src="selectedImage" class="preview-thumb" />
            <button class="preview-remove" @click="removeSelectedImage">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="comment-input-row">
            <input
              v-model="keyboardInput"
              class="comment-modal-input"
              placeholder="走心，说点好听的..."
              type="text"
              autofocus
              @keydown.enter="handleSubmitComment"
            />
            <button class="comment-tool-btn" @click="imageInputRef?.click()">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </button>
            <button class="comment-tool-btn" @click="showToast('表情功能开发中')">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="1.8">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9" stroke-linecap="round"/>
                <line x1="15" y1="9" x2="15.01" y2="9" stroke-linecap="round"/>
              </svg>
            </button>
            <button 
              class="comment-modal-send" 
              :disabled="isSubmitting || (!keyboardInput.trim() && !selectedImage)"
              @click="handleSubmitComment"
            >
              {{ isSubmitting ? '...' : '发送' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 举报弹窗 -->
    <ReportModal
      :visible="showReportModal"
      @close="showReportModal = false"
      @submit="handleReportSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'
import { useQueryClient } from '@tanstack/vue-query'
import ReportModal from '@/components/ReportModal.vue'
import { 
  usePost, 
  usePostDetail,
  type PostComment 
} from '@/composables/usePost'
import { fetchCareerPostDetail, type CareerPostDetail } from '@/api/careerPost'

// ===== Props 定义 =====
const props = defineProps<{
  /** 帖子/用户 ID，不传则从路由获取 */
  postId?: number
}>()

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 获取帖子ID（优先使用 props，否则从路由获取）
const postId = computed(() => {
  if (props.postId && props.postId > 0) {
    return props.postId
  }
  return Number(route.params.id)
})

// ===== Vue Query 全自动数据管理 =====
// 判断是否为立业帖子（ID 范围 3001-3999）
const isCareerPost = computed(() => postId.value >= 3001 && postId.value <= 3999)

// 立业帖子数据
const careerPostDetail = ref<CareerPostDetail | null>(null)
const careerComments = ref<PostComment[]>([])
const careerLikeUsers = ref<Array<{ avatar: string }>>([])
const isCareerLoading = ref(false)
const careerError = ref<Error | null>(null)

// 普通帖子数据（使用 composable）
const { 
  post: normalPost, 
  comments: normalComments, 
  likeUsers: normalLikeUsers,
  isLoading: normalIsLoading,
  error: normalError,
  toggleLike,
  toggleFollow,
  submitComment,
  toggleCommentLike,
  isLiking,
  isFollowing,
  isSubmitting,
  isTogglingComment,
  refetch: refetchNormalPost
} = usePost(postId.value > 0 ? postId.value : 0)

// 获取立业帖子详情
const fetchCareerPost = async () => {
  if (!isCareerPost.value) return
  
  isCareerLoading.value = true
  careerError.value = null
  try {
    const detail = await fetchCareerPostDetail(postId.value)
    careerPostDetail.value = detail
    
    // 模拟评论数据（立业帖子暂时使用模拟数据）
    careerComments.value = [
      {
        id: 3011,
        userId: 10,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        nickname: '职场新人',
        gender: 'male',
        userMeta: '25岁 · 产品经理',
        content: '非常实用的择业建议，感谢分享！',
        time: '2小时前',
        likes: 12,
        isLiked: false
      },
      {
        id: 3012,
        userId: 11,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        nickname: 'HR李姐',
        gender: 'female',
        userMeta: '30岁 · HR经理',
        content: '作为HR，我觉得这篇文章写得很中肯',
        time: '1小时前',
        likes: 8,
        isLiked: false
      }
    ]
    
    // 模拟点赞用户
    careerLikeUsers.value = [
      { avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop' }
    ]
  } catch (err) {
    careerError.value = err as Error
  } finally {
    isCareerLoading.value = false
  }
}

// 监听 postId 变化
watch(() => postId.value, (newId) => {
  if (newId >= 3001 && newId <= 3999) {
    fetchCareerPost()
  }
}, { immediate: true })

// 强制刷新：当 postId 变化时，清除缓存并重新获取数据
watch(() => postId.value, (newId) => {
  if (newId > 0 && !isCareerPost.value) {
    // 清除 Vue Query 缓存
    const queryClient = useQueryClient()
    queryClient.invalidateQueries({ queryKey: ['post', 'detail', newId] })
  }
}, { immediate: true })

// 根据帖子类型选择数据源
const post = computed(() => {
  if (isCareerPost.value) {
    return careerPostDetail.value
  }
  return normalPost.value
})

const comments = computed(() => {
  if (isCareerPost.value) {
    return careerComments.value
  }
  return normalComments.value
})

const likeUsers = computed(() => {
  if (isCareerPost.value) {
    return careerLikeUsers.value
  }
  return normalLikeUsers.value
})

const isLoading = computed(() => {
  if (isCareerPost.value) {
    return isCareerLoading.value
  }
  return normalIsLoading.value
})

const error = computed(() => {
  if (isCareerPost.value) {
    return careerError.value
  }
  return normalError.value
})

// 用于刷新（重新获取数据）
const refetch = async () => {
  if (isCareerPost.value) {
    await fetchCareerPost()
  }
}

const handleRefetch = () => {
  refetch()
}

// 监听 props.postId 变化，自动刷新数据
watch(() => props.postId, (newId, oldId) => {
  if (newId && newId > 0 && newId !== oldId) {
    console.log('PostDetail: postId changed from', oldId, 'to', newId)
    refetch()
  }
})

// ===== 本地状态 =====
const commentText = ref('')
const showCommentModal = ref(false)
const keyboardInput = ref('')
const selectedImage = ref<string | null>(null)
const selectedImageFile = ref<File | null>(null)
const imageInputRef = ref<HTMLInputElement | null>(null)

// 举报弹窗状态
const showReportModal = ref(false)
const reportTarget = ref<PostComment | null>(null)

// 子回复展开状态
const expandedReplies = ref<Set<number>>(new Set())

// 子回复数据（模拟）
const subRepliesMap = ref<Record<number, Array<{
  userId: number
  avatar: string
  nickname: string
  gender: string
  content: string
  time: string
  likes: number
}>>>({
  101: [
    { userId: 6, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '篮球爱好者', gender: 'male', content: '周末一起打球啊！我在滨江这边', time: '10分钟前', likes: 3 },
    { userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '浙大校友', gender: 'female', content: '校友你好！我也是浙大的', time: '20分钟前', likes: 5 },
  ],
  102: [
    { userId: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '杭州小姐姐', gender: 'female', content: '同杭州，可以一起约球', time: '5分钟前', likes: 2 },
    { userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '浙大校友', gender: 'female', content: '滨江哪里？我也在', time: '15分钟前', likes: 4 },
  ],
  103: [
    { userId: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '杭州小姐姐', gender: 'female', content: '浙大校友+1，可以认识一下', time: '8分钟前', likes: 3 },
    { userId: 6, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '篮球爱好者', gender: 'male', content: '校友好啊！', time: '18分钟前', likes: 2 },
  ],
  // 美食探店评论的子回复 (评论id: 1002)
  1002: [
    { userId: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: 'yolo', gender: 'female', content: '真的吗？我下次去试试！', time: '20分钟前', likes: 5 },
    { userId: 19, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡爱好者', gender: 'male', content: '抹茶控表示必须去打卡了', time: '15分钟前', likes: 3 },
    { userId: 44, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '美食探店', gender: 'female', content: '回复 @咖啡爱好者：强烈推荐，不踩雷！', time: '10分钟前', likes: 4 },
  ],
})

// ===== 事件处理 =====

const goBack = () => {
  const postId = Number(route.params.id)
  const from = route.query.from as string | undefined
  const careerSubTab = route.query.careerSubTab as string | undefined
  // 对于婚恋理论实践帖子，返回时直接跳转回社区页面并明确选中标签
  if ((postId >= 31 && postId <= 35) || (postId >= 8001 && postId <= 8005)) {
    router.push('/community?topTab=local&subTab=marriageTheory')
  }
  // 对于立业模块帖子（择业 101+、高考志愿 1-8），返回到社区立业页面并恢复子标签
  else if ((postId >= 1 && postId <= 8) || (postId >= 101 && postId <= 7999)) {
    const backQuery = careerSubTab
      ? `/community?topTab=career&careerSubTab=${careerSubTab}`
      : '/community?topTab=career'
    router.push(backQuery)
  } else {
    router.back()
  }
}

const goToUserProfile = (userId: number) => {
  if (!userId) {
    console.warn('goToUserProfile: userId 为空', userId)
    return
  }
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

const handleToggleFollow = () => {
  if (!post.value) return
  toggleFollow(post.value.id, post.value.isFollowing)
}

const handleToggleLike = () => {
  if (!post.value) return
  toggleLike(post.value.isLiked)
}

const handleCommentLike = (comment: PostComment) => {
  toggleCommentLike(comment.id, comment.isLiked)
}

const replyToComment = (comment: PostComment) => {
  showCommentModal.value = true
  const replyText = `回复 ${comment.nickname}：`
  commentText.value = replyText
  keyboardInput.value = replyText
}

// 切换子回复展开状态
const toggleReplyExpand = (commentId: number) => {
  if (expandedReplies.value.has(commentId)) {
    expandedReplies.value.delete(commentId)
  } else {
    expandedReplies.value.add(commentId)
  }
}

// 检查是否展开
const isReplyExpanded = (commentId: number) => {
  return expandedReplies.value.has(commentId)
}

// 获取子回复列表
const getSubReplies = (commentId: number) => {
  return subRepliesMap.value[commentId] || []
}

const openCommentModal = () => {
  showCommentModal.value = true
  keyboardInput.value = commentText.value
}

const closeCommentModal = () => {
  showCommentModal.value = false
}

const handleSubmitComment = async () => {
  const content = keyboardInput.value.trim()
  if (!content && !selectedImage.value) return
  
  try {
    await submitComment(content)
    commentText.value = ''
    keyboardInput.value = ''
    selectedImage.value = null
    selectedImageFile.value = null
    closeCommentModal()
    showToast(selectedImageFile.value ? '图片评论成功' : '评论成功')
  } catch {
    showToast('评论失败，请重试')
  }
}

const handleImageSelected = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    showToast('请选择图片文件')
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    showToast('图片大小不能超过10MB')
    return
  }

  selectedImageFile.value = file
  const reader = new FileReader()
  reader.onload = (e) => {
    selectedImage.value = e.target?.result as string
  }
  reader.readAsDataURL(file)

  // 重置 input 以便再次选择同一文件
  target.value = ''
}

const removeSelectedImage = () => {
  selectedImage.value = null
  selectedImageFile.value = null
}

// ===== 评论长按菜单 =====
const showContextMenu = ref(false)
const contextMenuPos = ref({ x: 0, y: 0 })
const contextMenuTarget = ref<PostComment | null>(null)

const showCommentContextMenuAtPos = (x: number, y: number, comment: PostComment) => {
  contextMenuTarget.value = comment
  showContextMenu.value = true
}

const showCommentContextMenu = (comment: PostComment) => {
  contextMenuTarget.value = comment
  showContextMenu.value = true
}

const hideContextMenu = () => {
  showContextMenu.value = false
  // 延迟清理目标，避免闪烁
  setTimeout(() => {
    if (!showContextMenu.value) {
      contextMenuTarget.value = null
    }
  }, 300)
}

// 鼠标点击评论内容 - 直接弹出操作菜单
let contextMenuTimer: ReturnType<typeof setTimeout> | null = null
const onCommentClick = (comment: PostComment, event?: MouseEvent) => {
  // 防止重复触发 - 如果菜单已打开则先关闭
  if (showContextMenu.value) {
    showContextMenu.value = false
    return
  }
  
  // 清除之前的定时器
  if (contextMenuTimer) {
    clearTimeout(contextMenuTimer)
  }
  
  // 设置当前评论目标
  contextMenuTarget.value = comment
  
  // 使用 requestAnimationFrame 确保 DOM 更新
  requestAnimationFrame(() => {
    showContextMenu.value = true
  })
}

const contextMenuAction = (action: string) => {
  const comment = contextMenuTarget.value
  hideContextMenu()

  if (!comment) return

  switch (action) {
    case 'reply':
      replyToComment(comment)
      break
    case 'copy':
      navigator.clipboard?.writeText(comment.content).then(() => {
        showToast('已复制')
      }).catch(() => {
        showToast('复制失败')
      })
      break
    case 'block':
      showToast(`已屏蔽用户：${comment.nickname}`)
      break
    case 'report':
      reportTarget.value = comment
      showReportModal.value = true
      break
  }
}

// 子回复点击处理
const onSubReplyClick = (reply: {
  userId: number
  avatar: string
  nickname: string
  gender: string
  content: string
  time: string
  likes: number
}) => {
  // 防止重复触发 - 如果菜单已打开则先关闭
  if (showContextMenu.value) {
    showContextMenu.value = false
    return
  }

  // 清除之前的定时器
  if (contextMenuTimer) {
    clearTimeout(contextMenuTimer)
  }

  // 将子回复转换为主评论格式
  contextMenuTarget.value = {
    id: reply.userId,
    userId: reply.userId,
    avatar: reply.avatar,
    nickname: reply.nickname,
    gender: reply.gender as 'male' | 'female',
    userMeta: '',
    content: reply.content,
    time: reply.time,
    likes: reply.likes,
    isLiked: false,
  }

  // 使用 requestAnimationFrame 确保 DOM 更新
  requestAnimationFrame(() => {
    showContextMenu.value = true
  })
}

// 处理举报提交
const handleReportSubmit = (reason: string) => {
  console.log('举报评论:', reportTarget.value?.content, '原因:', reason)
  showToast(`已举报：${reason}`)
  reportTarget.value = null
}

const scrollToComments = () => {
  const commentsSection = document.querySelector('.comments-section')
  if (commentsSection) {
    commentsSection.scrollIntoView({ behavior: 'smooth' })
  }
}

// ===== 暴露给父组件的方法 =====
defineExpose({
  /** 刷新帖子数据 */
  refresh: refetch,
  /** 当前帖子ID */
  currentPostId: postId,
  /** 帖子数据 */
  postData: post,
})

const previewImage = (index: number) => {
  showToast(`预览图片 ${index + 1}`)
}
</script>

<style scoped>
.post-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  color: #999;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f0f0f0;
  border-top-color: #07c160;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  color: #999;
}

.error-state button {
  padding: 8px 24px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 顶部导航 */
.detail-header {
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

.follow-btn {
  padding: 6px 16px;
  background: white;
  color: #07c160;
  border: 1px solid #07c160;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.follow-btn.following {
  background: #f5f5f5;
  color: #999;
  border-color: #e0e0e0;
}

.follow-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 帖子内容区域 */
.post-content-area {
  padding: 16px;
}

/* 精华帖卡片样式 */
.featured-post-card {
  border-radius: 16px;
  padding: 20px;
  color: #333;
  margin-bottom: 16px;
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
  object-fit: cover;
  border: 2px solid rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.featured-post-user {
  flex: 1;
}

.featured-post-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 2px;
}

.featured-post-meta {
  font-size: 13px;
  opacity: 0.9;
}

.featured-post-card .essence-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #ff6b6b;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.featured-post-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 12px;
  line-height: 1.4;
}

.featured-post-content {
  font-size: 15px;
  line-height: 1.6;
  opacity: 0.95;
  margin-bottom: 16px;
  white-space: pre-wrap;
}

.featured-post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.featured-post-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.featured-post-btn:active {
  background: rgba(255, 255, 255, 0.3);
}

.yo-icon-small {
  font-size: 11px;
  font-weight: 700;
}

.featured-post-stats {
  display: flex;
  gap: 16px;
}

.featured-post-stats .stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  opacity: 0.9;
}

.featured-post-stats .circle-icon.small {
  width: 20px;
  height: 20px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.post-images {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  margin-bottom: 12px;
}

.post-image-wrapper {
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 8px;
}

.featured-post-card .post-image-wrapper {
  border-radius: 12px;
}

.post-image-wrapper.single {
  grid-column: span 1;
  max-width: 200px;
}

.post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
}

.post-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-radius: 12px;
}

.post-time {
  font-size: 13px;
  color: #999;
}

.post-topic {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #576b95;
}

.topic-tag {
  font-size: 14px;
}

/* 点赞区域 */
.likes-section-wrapper {
  background: white;
  margin-top: 8px;
  padding: 12px 16px;
}

.likes-section {
  display: flex;
  align-items: center;
  gap: 8px;
}

.like-avatars {
  display: flex;
}

.like-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  margin-left: -8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.like-avatar:first-child {
  margin-left: 0;
}

.like-text {
  font-size: 13px;
  color: #999;
  margin-left: 4px;
}

/* 评论区 */
.comments-section {
  background: white;
  margin-top: 8px;
  padding: 16px;
}

.comments-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 0;
}

.comments-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.comment-item {
  display: flex;
  gap: 12px;
}

.comment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  cursor: pointer;
}

.comment-main {
  flex: 1;
  min-width: 0;
}

.comment-user-info {
  margin-bottom: 4px;
}

.comment-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.comment-name {
  font-size: 14px;
  font-weight: 600;
  color: #576b95;
  cursor: pointer;
}

.comment-name-row .gender-icon {
  display: flex;
  align-items: center;
}

.comment-meta {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.comment-content {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 4px;
  padding: 8px 0;
  user-select: text;
  -webkit-user-select: text;
  cursor: pointer;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0.05);
  touch-action: manipulation;
  position: relative;
}

/* 评论内容悬停效果 */
.comment-content:hover {
  background: rgba(0, 0, 0, 0.02);
  border-radius: 4px;
}

.comment-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.comment-meta-left {
  display: flex;
  align-items: center;
  gap: 0;
}

.comment-time {
  font-size: 12px;
  color: #999;
}

.comment-reply-text {
  font-size: 12px;
  color: #999;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  margin-left: 0;
}

.comment-reply-text:active {
  opacity: 0.7;
}

.comment-reply-btn {
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.comment-reply-btn:active {
  opacity: 0.6;
}

.comment-like-btn {
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.comment-like-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.comment-like-count {
  font-size: 12px;
  color: #999;
  min-width: 16px;
  text-align: center;
}

.comment-like-btn.liked .comment-like-count {
  color: #ef4444;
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
  width: 20px;
  height: 20px;
}

.circle-icon.liked {
  border-color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
}

/* 回复数量 */
.comment-reply-count {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  padding: 6px 0;
  cursor: pointer;
}

.reply-count-text {
  font-size: 13px;
  color: #576b95;
  font-weight: 500;
}

.reply-arrow {
  transition: transform 0.3s ease;
}

.reply-arrow.arrow-expanded {
  transform: rotate(90deg);
}

/* 子回复列表 */
.sub-replies-list {
  margin-top: 8px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.sub-reply-item {
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.sub-reply-item:last-child {
  border-bottom: none;
}

.sub-reply-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  cursor: pointer;
}

.sub-reply-avatar:active {
  opacity: 0.8;
}

.sub-reply-content {
  flex: 1;
}

.sub-reply-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.sub-reply-name {
  font-size: 13px;
  color: #576b95;
  font-weight: 500;
  cursor: pointer;
}

.sub-reply-name:active {
  opacity: 0.7;
}

.sub-reply-text {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 6px;
}

.sub-reply-footer {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sub-reply-time {
  font-size: 12px;
  color: #999;
}

.sub-reply-likes {
  font-size: 12px;
  color: #999;
}

/* 底部操作栏 */
.bottom-action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #f0f0f0;
  padding: 8px 16px;
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  z-index: 100;
}

.action-main {
  display: flex;
  align-items: center;
  gap: 12px;
}

.input-wrapper {
  flex: 1;
  background: #f5f5f5;
  border-radius: 20px;
  padding: 8px 16px;
}

.comment-input {
  width: 100%;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  outline: none;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: none;
  border: none;
  padding: 4px 8px;
  cursor: pointer;
}

.action-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-label {
  font-size: 11px;
  color: #666;
}

.action-label.is-liked {
  color: #ff6b6b;
}

.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 评论弹窗 */
.comment-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 200;
}

.comment-modal-container {
  width: 100%;
  max-width: 600px;
  background: #f5f5f5;
  border-radius: 16px 16px 0 0;
  padding: 12px 16px 28px;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* 图片预览 */
.comment-image-preview {
  position: relative;
  display: inline-block;
  margin-bottom: 10px;
}

.preview-thumb {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.preview-remove {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px;
  height: 20px;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

.comment-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border-radius: 24px;
  padding: 6px 6px 6px 16px;
}

.comment-modal-input {
  flex: 1;
  padding: 8px 0;
  background: transparent;
  border: none;
  font-size: 15px;
  outline: none;
  min-width: 0;
}

.comment-modal-input::placeholder {
  color: #bbb;
}

.comment-tool-btn {
  background: none;
  border: none;
  padding: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.comment-tool-btn:active {
  opacity: 0.6;
}

.comment-modal-send {
  padding: 8px 20px;
  background: #ccc;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;
  white-space: nowrap;
}

.comment-modal-send:not(:disabled) {
  background: #07c160;
}

.comment-modal-send:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>

<style>
/* 评论操作弹窗样式 - 全局样式 */
.comment-action-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.comment-action-modal {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding: 12px 0 0;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
}

/* 顶部拖动条 */
.comment-action-modal::before {
  content: '';
  display: block;
  width: 40px;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  margin: 0 auto 16px;
}

.comment-action-modal .modal-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  font-size: 16px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  margin: 0 12px;
  border-radius: 12px;
}

.comment-action-modal .modal-item:hover {
  background: #f8f8f8;
}

.comment-action-modal .modal-item:active {
  background: #f0f0f0;
  transform: scale(0.98);
}

.comment-action-modal .modal-item svg {
  color: #07c160;
  flex-shrink: 0;
}

.comment-action-modal .modal-item.danger {
  color: #ff4d4f;
}

.comment-action-modal .modal-item.danger svg {
  color: #ff4d4f;
}

.comment-action-modal .modal-cancel {
  padding: 18px;
  text-align: center;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  border-top: 1px solid #f0f0f0;
  margin-top: 12px;
  font-weight: 500;
  transition: background 0.2s;
}

.comment-action-modal .modal-cancel:hover {
  background: #f8f8f8;
}
</style>
