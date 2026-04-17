// Vue Query Composable - 用户资料数据管理
import { computed, type Ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { fetchUserById } from '@/data/user-profile'
import type { User } from '@/data/user-profile'

// Query Keys - 用于缓存管理
export const userKeys = {
  all: ['users'] as const,
  detail: (userId: number) => [...userKeys.all, 'detail', userId] as const,
}

// 适配后的用户资料类型（与 FateCard 结构一致）
export interface AdaptedUserProfile {
  id: number
  avatar: string
  /** 昵称（同 nickname，供 WhisperModal 等组件使用） */
  name: string
  nickname: string
  gender?: string
  age: number
  /** 身高字符串，从 basicInfo.height 提取，供 WhisperModal 使用 */
  height?: string
  school: string
  location: string
  isFollowing: boolean
  verify?: string
  tags: Array<{ icon?: string; text: string }>
  introList: Array<{ icon: string; text: string }>
  photoCards: Array<{ id: number; icon: string; title: string; image: string }>
  basicInfo: Array<{ icon: string; text: string }>
  verifyItems: Array<{ icon: string; text: string }>
  qaList: Array<{ question: string; answer: string }>
  mbti?: string
  mbtiTitle?: string
  momentsCount?: number
  moments?: Array<{
    id?: number
    content: string
    img?: string
    comments?: number
    likes?: number
    isVideo?: boolean
    isLiked?: boolean
  }>
  ipCity?: string
  favoriteSong?: { name: string; desc: string }
}

// 数据适配函数：将 User 转换为 AdaptedUserProfile
function adaptUserData(user: User): AdaptedUserProfile {
  // 转换照片数据
  const photoCards = user.photos?.map((photo, index) => ({
    id: index + 1,
    icon: getPhotoIcon(index),
    title: getPhotoTitle(index),
    image: photo,
  })) || []

  // 转换个人简介数据
  const introList = user.bio?.map((text, index) => ({
    icon: getIntroIcon(index),
    text,
  })) || []

  // 转换基础资料数据
  const basicInfo = user.basicInfo?.map(item => ({
    icon: getBasicInfoIcon(item.type),
    text: item.value,
  })) || []

  // 提取身高（用于 WhisperModal）
  const heightItem = user.basicInfo?.find(item => item.type === 'height')
  const height = heightItem?.value

  // 转换认证数据
  const verifyItems = user.certifications?.map(cert => ({
    icon: cert.icon,
    text: cert.name,
  })) || []

  // 转换动态数据
  const moments = user.moments?.map((moment) => {
    return {
      id: moment.id,
      content: moment.content,
      img: moment.images?.[0],
      comments: moment.comments,
      likes: moment.likes,
      isVideo: false,
      isLiked: false,
    }
  })

  return {
    id: user.id,
    avatar: user.avatar,
    name: user.nickname,
    nickname: user.nickname,
    gender: user.gender,
    age: user.age,
    height,
    school: user.school,
    location: user.location,
    isFollowing: user.isFollowing,
    verify: user.verify,
    tags: user.tags || [],
    introList,
    photoCards,
    basicInfo,
    verifyItems,
    qaList: user.qaList || [],
    mbti: user.mbti,
    mbtiTitle: user.mbtiTitle,
    momentsCount: user.momentsCount,
    moments,
    ipCity: user.ipLocation,
    favoriteSong: user.favoriteSong,
  }
}

// 辅助函数：获取照片图标
function getPhotoIcon(index: number): string {
  const icons = ['😄', '🚴', '🏖️', '📷', '🎸', '🐾']
  return icons[index] || '📷'
}

// 辅助函数：获取照片标题
function getPhotoTitle(index: number): string {
  const titles = ['笑起来的样子', '生活中的样子', '得意的旅行照', '认真凹造型', '自信的才艺', '宠物小伙伴']
  return titles[index] || `照片${index + 1}`
}

// 辅助函数：获取简介图标
function getIntroIcon(index: number): string {
  const icons = ['📍', '💼', '✨', '💕', '🌟']
  return icons[index] || '✨'
}

// 辅助函数：获取基础资料图标
function getBasicInfoIcon(type: string): string {
  const iconMap: Record<string, string> = {
    height: '📏',
    weight: '⚖️',
    zodiac: '♈',
    education: '🎓',
    job: '💼',
    salary: '💰',
    marriage: '💍',
    location: '📍',
  }
  return iconMap[type] || '📋'
}

interface UseUserProfileOptions {
  /** 是否启用查询，默认为true */
  enabled?: Ref<boolean> | boolean
}

/**
 * 获取用户资料（使用 Vue Query）
 * @param userId 用户ID（响应式 ref）
 * @param options 配置选项
 */
export function useUserProfile(userId: Ref<number> | number, options?: UseUserProfileOptions) {
  const userIdValue = computed(() => typeof userId === 'number' ? userId : userId.value)
  
  // 外部传入的enabled条件，默认为true
  const externalEnabled = computed(() => {
    if (options?.enabled === undefined) return true
    return typeof options.enabled === 'boolean' ? options.enabled : options.enabled.value
  })

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: computed(() => userKeys.detail(userIdValue.value)),
    queryFn: async () => {
      const user = await fetchUserById(userIdValue.value)
      return adaptUserData(user)
    },
    enabled: computed(() => userIdValue.value > 0 && externalEnabled.value),
    staleTime: 5 * 60 * 1000, // 5分钟内数据视为新鲜
    retry: 1,
  })

  return {
    user: data,
    isLoading,
    error,
    refetch,
  }
}

// 重新导出类型
export type { User } from '@/data/user-profile'
