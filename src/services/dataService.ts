// src/services/dataService.ts
// 全局数据管理中心 - 方案三：简易版数据流通

import { reactive, computed } from 'vue'
import {
  allMoments,
  partnerMoments,
  sincereMoments,
  latestMoments,
  hometownMoments,
  treeHoleMoments,
  alumniMoments,
  peerMoments,
  marriageTheoryMoments,
  followingListMoments,
  likeMoments,
  mockComments,
  mockLikeUsers,
  marriageTheoryComments,
  marriageTheoryLikeUsers,
  type Moment,
  type Comment,
} from '@/data/community'
import { marriageTheoryPostsData } from '@/data/recommend'
import { chengyiPostsData, postsData, type ChengyiPost, type Post } from '@/data/recommend'

// ==================== 存储键名 ====================
const STORAGE_KEY = {
  MOMENTS: 'hm_moments',
  COMMENTS: 'hm_comments',
  POSTS: 'hm_posts',
  CHENGYI_POSTS: 'hm_chengyi_posts',
  LIKES: 'hm_likes',
  USER_PROFILE: 'hm_user_profile',
}

// ==================== 辅助函数：LocalStorage 操作 ====================
function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch {
    return defaultValue
  }
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('Failed to save to localStorage:', e)
  }
}

// ==================== 辅助函数：模拟网络延迟 ====================
function simulateDelay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// ==================== 全局响应式数据 ====================
export const globalData = reactive({
  // 所有动态数据（合并所有分类）
  allMoments: [] as Moment[],
  partnerMoments: [] as Moment[],
  sincereMoments: [] as Moment[],
  latestMoments: [] as Moment[],
  hometownMoments: [] as Moment[],
  treeHoleMoments: [] as Moment[],
  alumniMoments: [] as Moment[],
  peerMoments: [] as Moment[],
  marriageTheoryMoments: [] as Moment[],
  followingListMoments: [] as Moment[],
  likeMoments: [] as Moment[],

  // 评论数据
  comments: {} as Record<string, Comment[]>,

  // 点赞用户数据
  likeUsers: {} as Record<string, { avatar: string }[]>,

  // 帖子数据
  posts: [] as Post[],
  chengyiPosts: [] as ChengyiPost[],

  // 当前用户信息
  currentUser: {
    id: 1,
    nickname: '我',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
    isAuthenticated: false,
    following: [] as number[], // 关注用户ID列表
    likedMoments: [] as number[], // 点赞的动态ID列表
    likedPosts: [] as number[], // 点赞的帖子ID列表
  },
})

// ==================== 初始化数据 ====================
export function initData() {
  // 从 localStorage 加载或初始化默认数据
  globalData.allMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_all', allMoments)
  globalData.partnerMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_partner', partnerMoments)
  globalData.sincereMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_sincere', sincereMoments)
  globalData.latestMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_latest', latestMoments)
  globalData.hometownMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_hometown', hometownMoments)
  globalData.treeHoleMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_treehole', treeHoleMoments)
  globalData.marriageTheoryMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_marriageTheory', marriageTheoryMoments)
  globalData.alumniMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_alumni', alumniMoments)
  globalData.peerMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_peer', peerMoments)
  globalData.followingListMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_following', followingListMoments)
  globalData.likeMoments = loadFromStorage(STORAGE_KEY.MOMENTS + '_likes', likeMoments)

  // 修复 treeHoleMoments 中缺少 id 字段的数据（从 localStorage 加载的旧数据可能没有 id）
  if (globalData.treeHoleMoments.length > 0 && globalData.treeHoleMoments[0].id === undefined) {
    // 使用默认数据中的 id（userId 作为 id）
    globalData.treeHoleMoments = globalData.treeHoleMoments.map(m => ({
      ...m,
      id: m.id || m.userId
    }))
  }

  // 强制使用新的 mock 数据，不走缓存（开发环境）
  // 评论数据：优先从 localStorage 加载，如果没有则合并基础评论和婚恋理论实践评论
  const baseComments = loadFromStorage(STORAGE_KEY.COMMENTS, mockComments)
  globalData.comments = {
    ...baseComments,
    ...marriageTheoryComments
  }
  // 点赞用户数据：合并基础点赞用户和婚恋理论实践点赞用户
  const baseLikeUsers = loadFromStorage(STORAGE_KEY.LIKES, mockLikeUsers)
  globalData.likeUsers = {
    ...baseLikeUsers,
    ...marriageTheoryLikeUsers
  }
  // 强制刷新帖子数据，确保与代码中的数据一致
  // 直接使用最新数据，清除旧缓存
  localStorage.removeItem(STORAGE_KEY.POSTS)
  localStorage.removeItem(STORAGE_KEY.CHENGYI_POSTS)
  // 合并所有推荐页面帖子数据（悦目、诚意贴、婚恋理论实践）
  globalData.posts = [...postsData, ...marriageTheoryPostsData]
  globalData.chengyiPosts = chengyiPostsData
  // 同时更新 localStorage
  persistPosts()

  // 加载用户数据
  const savedUser = loadFromStorage(STORAGE_KEY.USER_PROFILE, null)
  if (savedUser) {
    Object.assign(globalData.currentUser, savedUser)
  }
}

// ==================== 持久化函数 ====================
function persistMoments() {
  saveToStorage(STORAGE_KEY.MOMENTS + '_all', globalData.allMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_partner', globalData.partnerMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_sincere', globalData.sincereMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_latest', globalData.latestMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_hometown', globalData.hometownMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_treehole', globalData.treeHoleMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_alumni', globalData.alumniMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_peer', globalData.peerMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_marriageTheory', globalData.marriageTheoryMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_following', globalData.followingListMoments)
  saveToStorage(STORAGE_KEY.MOMENTS + '_likes', globalData.likeMoments)
}

function persistComments() {
  saveToStorage(STORAGE_KEY.COMMENTS, globalData.comments)
}

function persistPosts() {
  saveToStorage(STORAGE_KEY.POSTS, globalData.posts)
  saveToStorage(STORAGE_KEY.CHENGYI_POSTS, globalData.chengyiPosts)
}

function persistUser() {
  saveToStorage(STORAGE_KEY.USER_PROFILE, globalData.currentUser)
}

// ==================== 数据操作方法 ====================

/**
 * 获取动态列表
 * @param type 动态类型
 * @returns 动态列表
 */
export async function fetchMoments(type: string): Promise<Moment[]> {
  await simulateDelay(300)
  switch (type) {
    case 'all': return globalData.allMoments
    case 'partner': return globalData.partnerMoments
    case 'sincere': return globalData.sincereMoments
    case 'latest': return globalData.latestMoments
    case 'hometown': return globalData.hometownMoments
    case 'treehole': return globalData.treeHoleMoments
    case 'alumni': return globalData.alumniMoments
    case 'peer': return globalData.peerMoments
    case 'marriageTheory': return globalData.marriageTheoryMoments
    case 'following': return globalData.followingListMoments
    case 'likes': return globalData.likeMoments
    default: return globalData.allMoments
  }
}

/**
 * 点赞/取消点赞动态
 * @param userId 用户ID
 * @param momentType 动态类型（用于定位到正确的数组）
 * @returns 是否点赞成功
 */
export async function toggleMomentLike(userId: number, momentType: string = 'all'): Promise<boolean> {
  await simulateDelay(200)

  const updateMoment = (moments: Moment[]) => {
    const moment = moments.find(m => m.userId === userId)
    if (moment) {
      moment.isLiked = !moment.isLiked
      moment.likes += moment.isLiked ? 1 : -1
    }
  }

  // 更新所有包含该动态的数组
  updateMoment(globalData.allMoments)
  updateMoment(globalData.partnerMoments)
  updateMoment(globalData.sincereMoments)
  updateMoment(globalData.latestMoments)
  updateMoment(globalData.hometownMoments)
  updateMoment(globalData.treeHoleMoments)
  updateMoment(globalData.alumniMoments)
  updateMoment(globalData.peerMoments)
  updateMoment(globalData.marriageTheoryMoments)
  updateMoment(globalData.followingListMoments)
  updateMoment(globalData.likeMoments)

  // 更新用户点赞列表
  if (globalData.currentUser.likedMoments.includes(userId)) {
    globalData.currentUser.likedMoments = globalData.currentUser.likedMoments.filter(id => id !== userId)
  } else {
    globalData.currentUser.likedMoments.push(userId)
  }

  persistMoments()
  persistUser()
  return true
}

/**
 * 关注/取消关注用户
 * @param userId 用户ID
 * @returns 是否操作成功
 */
export async function toggleFollow(userId: number): Promise<boolean> {
  await simulateDelay(200)

  const updateFollow = (moments: Moment[]) => {
    const moment = moments.find(m => m.userId === userId)
    if (moment) {
      moment.isFollowing = !moment.isFollowing
    }
  }

  // 更新所有包含该用户的动态
  updateFollow(globalData.allMoments)
  updateFollow(globalData.partnerMoments)
  updateFollow(globalData.sincereMoments)
  updateFollow(globalData.latestMoments)
  updateFollow(globalData.hometownMoments)
  updateFollow(globalData.treeHoleMoments)
  updateFollow(globalData.alumniMoments)
  updateFollow(globalData.peerMoments)
  updateFollow(globalData.marriageTheoryMoments)
  updateFollow(globalData.followingListMoments)
  updateFollow(globalData.likeMoments)

  // 更新诚意贴中的关注状态
  const chengyiPost = globalData.chengyiPosts.find(p => p.userId === userId)
  if (chengyiPost) {
    chengyiPost.isFollowing = !chengyiPost.isFollowing
  }

  // 更新用户关注列表
  if (globalData.currentUser.following.includes(userId)) {
    globalData.currentUser.following = globalData.currentUser.following.filter(id => id !== userId)
  } else {
    globalData.currentUser.following.push(userId)
  }

  persistMoments()
  persistPosts()
  persistUser()
  return true
}

/**
 * 发布新动态
 * @param content 内容
 * @param images 图片数组
 * @param topic 话题
 * @returns 是否发布成功
 */
export async function publishMoment(
  content: string,
  images: string[] = [],
  topic?: string
): Promise<boolean> {
  await simulateDelay(500)

  const newMoment: Moment = {
    userId: Date.now(),
    avatar: globalData.currentUser.avatar,
    nickname: globalData.currentUser.nickname,
    content,
    images,
    comments: 0,
    likes: 0,
    isLiked: false,
    isFollowing: false,
    activeStatus: '刚刚发布',
    topic: topic ? { name: topic } : undefined,
  }

  globalData.allMoments.unshift(newMoment)
  globalData.latestMoments.unshift(newMoment)

  persistMoments()
  return true
}

/**
 * 获取评论列表
 * @param nickname 用户昵称（作为key）
 * @returns 评论列表
 */
export async function fetchComments(nickname: string): Promise<Comment[]> {
  await simulateDelay(300)
  return globalData.comments[nickname] || []
}

/**
 * 发表评论
 * @param nickname 动态作者昵称
 * @param content 评论内容
 * @returns 是否发布成功
 */
export async function publishComment(nickname: string, content: string): Promise<boolean> {
  await simulateDelay(400)

  if (!globalData.comments[nickname]) {
    globalData.comments[nickname] = []
  }

  const newComment: Comment = {
    id: Date.now(),
    avatar: globalData.currentUser.avatar,
    nickname: globalData.currentUser.nickname,
    content,
    time: '刚刚',
    likes: 0,
    isLiked: false,
  }

  globalData.comments[nickname].unshift(newComment)

  // 更新动态评论数
  const updateCommentCount = (moments: Moment[]) => {
    const moment = moments.find(m => m.nickname === nickname)
    if (moment) moment.comments++
  }

  updateCommentCount(globalData.allMoments)
  updateCommentCount(globalData.partnerMoments)
  updateCommentCount(globalData.sincereMoments)
  updateCommentCount(globalData.latestMoments)

  persistComments()
  persistMoments()
  return true
}

/**
 * 获取诚意贴列表
 * @returns 诚意贴列表
 */
export async function fetchChengyiPosts(): Promise<ChengyiPost[]> {
  await simulateDelay(300)
  return globalData.chengyiPosts
}

/**
 * 点赞/取消点赞诚意贴
 * @param postId 帖子ID
 * @returns 是否操作成功
 */
export async function toggleChengyiLike(postId: number): Promise<boolean> {
  await simulateDelay(200)

  const post = globalData.chengyiPosts.find(p => p.id === postId)
  if (post) {
    post.isLiked = !post.isLiked
    post.likes += post.isLiked ? 1 : -1

    if (globalData.currentUser.likedPosts.includes(postId)) {
      globalData.currentUser.likedPosts = globalData.currentUser.likedPosts.filter(id => id !== postId)
    } else {
      globalData.currentUser.likedPosts.push(postId)
    }

    persistPosts()
    persistUser()
    return true
  }
  return false
}

/**
 * 关注/取消关注诚意贴作者
 * @param userId 用户ID
 * @returns 是否操作成功
 */
export async function toggleChengyiFollow(userId: number): Promise<boolean> {
  await simulateDelay(200)

  const post = globalData.chengyiPosts.find(p => p.userId === userId)
  if (post) {
    // 切换诚意贴的关注状态
    post.isFollowing = !post.isFollowing
    persistPosts()

    // 同步更新动态中的关注状态（不重复切换诚意贴状态）
    const updateFollow = (moments: Moment[]) => {
      const moment = moments.find(m => m.userId === userId)
      if (moment) {
        moment.isFollowing = !moment.isFollowing
      }
    }

    updateFollow(globalData.allMoments)
    updateFollow(globalData.partnerMoments)
    updateFollow(globalData.sincereMoments)
    updateFollow(globalData.latestMoments)
    updateFollow(globalData.hometownMoments)
    updateFollow(globalData.treeHoleMoments)
    updateFollow(globalData.alumniMoments)
    updateFollow(globalData.peerMoments)
    updateFollow(globalData.marriageTheoryMoments)
    updateFollow(globalData.followingListMoments)
    updateFollow(globalData.likeMoments)

    // 更新用户关注列表
    if (globalData.currentUser.following.includes(userId)) {
      globalData.currentUser.following = globalData.currentUser.following.filter(id => id !== userId)
    } else {
      globalData.currentUser.following.push(userId)
    }

    persistMoments()
    persistUser()
    return true
  }
  return false
}

/**
 * 获取帖子列表（悦目）
 * @returns 帖子列表
 */
export async function fetchPosts(): Promise<Post[]> {
  await simulateDelay(300)
  return globalData.posts
}

/**
 * 点赞/取消点赞帖子
 * @param postId 帖子ID
 * @returns 是否操作成功
 */
export async function togglePostLike(postId: number): Promise<boolean> {
  await simulateDelay(200)

  const post = globalData.posts.find(p => p.id === postId)
  if (post) {
    post.liked = !post.liked
    post.likes += post.liked ? 1 : -1

    if (globalData.currentUser.likedPosts.includes(postId)) {
      globalData.currentUser.likedPosts = globalData.currentUser.likedPosts.filter(id => id !== postId)
    } else {
      globalData.currentUser.likedPosts.push(postId)
    }

    persistPosts()
    persistUser()
    return true
  }
  return false
}

/**
 * 检查是否已关注用户
 * @param userId 用户ID
 * @returns 是否已关注
 */
export function isFollowing(userId: number): boolean {
  return globalData.currentUser.following.includes(userId)
}

/**
 * 检查是否已点赞动态
 * @param userId 用户ID
 * @returns 是否已点赞
 */
export function isMomentLiked(userId: number): boolean {
  return globalData.currentUser.likedMoments.includes(userId)
}

/**
 * 检查是否已点赞帖子
 * @param postId 帖子ID
 * @returns 是否已点赞
 */
export function isPostLiked(postId: number): boolean {
  return globalData.currentUser.likedPosts.includes(postId)
}

/**
 * 获取当前用户信息
 * @returns 当前用户
 */
export function getCurrentUser() {
  return globalData.currentUser
}

/**
 * 更新用户信息
 * @param data 要更新的数据
 */
export async function updateUserInfo(data: Partial<typeof globalData.currentUser>) {
  await simulateDelay(300)
  Object.assign(globalData.currentUser, data)
  persistUser()
}

/**
 * 完成认证
 */
export async function completeAuthentication() {
  await simulateDelay(500)
  globalData.currentUser.isAuthenticated = true
  persistUser()
}

// ==================== 计算属性 ====================

/** 关注数量 */
export const followingCount = computed(() => globalData.currentUser.following.length)

/** 点赞的动态数量 */
export const likedMomentsCount = computed(() => globalData.currentUser.likedMoments.length)

/** 点赞的帖子数量 */
export const likedPostsCount = computed(() => globalData.currentUser.likedPosts.length)

/** 是否已认证 */
export const isAuthenticated = computed(() => globalData.currentUser.isAuthenticated)
