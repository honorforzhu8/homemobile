/**
 * src/types/index.ts
 * 全局公共类型定义，集中管理所有共享接口
 */

/** 悦目帖子 */
export interface Post {
  id: number
  userId: number
  title: string
  content: string
  author: string
  avatar?: string
  avatarText: string
  avatarColor: string
  time: string
  likes: number
  comments: number
  liked: boolean
  isExpanded?: boolean
  gender?: 'male' | 'female'
  age?: number
  city?: string
  occupation?: string
  school?: string
  isFollowing?: boolean
}

/** 诚意贴 */
export interface ChengyiPost {
  id: number
  userId: number
  name: string
  nickname: string
  avatar: string
  gender: 'male' | 'female'
  meta: string
  isFollowing: boolean
  content: string
  images: string[]
  comments: number
  likes: number
  isLiked: boolean
  isExpanded: boolean
  activeStatus?: string
  topic?: { name: string }
}

/** 觅知音照片 */
export interface Photo {
  id: number
  userId: number
  url: string
  title: string
  author: string
  avatarText: string
  avatarColor: string
  topTag?: string
  bottomLine1?: string
  bottomLine2?: string
}

/** 职位推荐卡片 */
export interface JobItem {
  title: string
  match: number
  description: string
}

/** 主页图标入口 */
export interface MainIcon {
  label: string
  image?: string
  icon?: string
  gradient: string
}

/** 霍兰德测评题目 */
export interface Question {
  id: number
  text: string
  type: 'R' | 'I' | 'A' | 'S' | 'E' | 'C'
}

/** 霍兰德维度信息 */
export interface HollandDimension {
  letter: string
  name: string
  score: number
  level: 'high' | 'medium' | 'low'
  levelLabel: string
  icon: string
  iconColor: string
  core: string
  description: string
}

/** 30天行动计划周 */
export interface WeekPlan {
  week: 'week1' | 'week2' | 'week3' | 'week4'
  badge: string
  title: string
  items: string[]
}

/** 择业页卡片 */
export interface CardItem {
  id: number
  title: string
  subtitle: string
  avatar: string
  username: string
  userTitle: string
  likes: number
  content: string
  isLiked: boolean
}

/** 择业内容区块 */
export interface ContentSection {
  title: string
  content: string
}
