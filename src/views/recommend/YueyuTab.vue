<template>
  <div class="yueyu-section">
    <!-- 悦目帖子列表 -->
    <div class="posts-list">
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
              @click="onFollow(post)"
            >
              关注
            </button>
            <button class="more-btn" @click="onMore(post)">⋮</button>
          </div>
        </div>

        <!-- 帖子内容 -->
        <div class="post-content-area" @click="goToPostDetail(post)">
          <!-- 标题 -->
          <div class="post-title">{{ post.title }}</div>
          
          <!-- 内容 - 默认2行截断，点击进入详情 -->
          <p class="content-text line-clamp-2">
            {{ post.content }}
          </p>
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
            <button class="action-btn like-circle-btn" :class="{ liked: post.liked }" @click="onToggleLike(post)">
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
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { globalData, initData, togglePostLike, type Post } from '@/services/dataService'
import WhisperModal from '@/components/WhisperModal.vue'
import { useUserDetail } from '@/services/userService'

const router = useRouter()

// 声明事件
const emit = defineEmits<{
  (e: 'toast', message: string): void
}>()

// WhisperModal 状态
const showWhisperModal = ref(false)
const selectedUser = ref({
  avatar: '',
  nickname: '',
  meta: '',
})

// 用户详细信息映射
const userDetailMap = ref<Map<number, any>>(new Map())

// 初始化数据
onMounted(async () => {
  initData()
  // 预加载所有用户详细信息
  await preloadUserDetails()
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

async function onToggleLike(post: Post) {
  await togglePostLike(post.id)
}

// 关注用户
function onFollow(post: Post) {
  post.isFollowing = true
}

// 更多操作
function onMore(post: Post) {
  console.log('More options for post:', post.id)
}

// 跳转到帖子详情
function goToPostDetail(post: Post) {
  router.push(`/post/${post.id}`)
}

// 跳转到用户主页
function goToUserProfile(userId: number) {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

// 打开私信弹窗
function openWhisperModal(post: Post) {
  const meta = []
  if (post.age) meta.push(`${post.age}岁`)
  if (post.city) meta.push(post.city)
  if (post.occupation) meta.push(post.occupation)
  if (post.school) meta.push(post.school)

  selectedUser.value = {
    avatar: post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`,
    nickname: post.author,
    meta: meta.join(' · '),
  }
  showWhisperModal.value = true
}

// 跳转到发布页面
const goToPublish = () => {
  router.push('/publish')
}
</script>

<style scoped>
.yueyu-section {
  padding: 12px 16px;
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

.content-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  word-break: break-word;
  margin-bottom: 12px;
}

/* 内容2行截断 */
.content-text.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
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

/* 发布按钮 - 固定在右下角 */
.publish-btn-fixed {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #07c160 0%, #05a050 100%);
  border: none;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
}

.publish-btn-fixed:active {
  transform: scale(0.95);
  box-shadow: 0 2px 8px rgba(7, 193, 96, 0.3);
}

.publish-btn-fixed .plus-icon {
  font-size: 32px;
  color: white;
  font-weight: 300;
  line-height: 1;
}
</style>
