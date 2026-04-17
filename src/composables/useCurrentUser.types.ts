// src/composables/useCurrentUser.types.ts
// 当前用户资料类型 + 数据适配

import type { User } from '@/data/user-profile'

/** 当前登录用户的完整展示资料 */
export interface CurrentUserProfile {
  id: number
  nickname: string
  /** 头像 URL（优先使用 globalData 中实时更新的头像） */
  avatar: string
  gender?: string
  age: number
  school: string
  location: string
  verify?: string
  /** 是否已完成实名认证 */
  isAuthenticated: boolean
  /** 认证列表 */
  certifications: Array<{ icon: string; name: string; done: boolean }>
  /** 基础资料 */
  basicInfo: Array<{ type: string; value: string }>
  /** 个人标签 */
  tags: Array<{ icon?: string; text: string }>
  /** 个人简介 */
  bio: string[]
  ipLocation?: string
  momentsCount?: number
}

/**
 * 将 User（user-profile 数据）+ globalCurrentUser（dataService 基础信息）
 * 合并为当前用户展示资料
 */
export function adaptCurrentUser(
  user: User,
  globalCurrent: { id: number; nickname: string; avatar: string; isAuthenticated: boolean },
): CurrentUserProfile {
  return {
    id: user.id,
    // 优先使用 globalData 中可能被编辑更新过的昵称和头像
    nickname: globalCurrent.nickname !== '我' ? globalCurrent.nickname : user.nickname,
    avatar: globalCurrent.avatar || user.avatar,
    gender: user.gender,
    age: user.age,
    school: user.school,
    location: user.location,
    verify: user.verify,
    isAuthenticated: globalCurrent.isAuthenticated,
    certifications: user.certifications || [],
    basicInfo: user.basicInfo || [],
    tags: user.tags || [],
    bio: user.bio || [],
    ipLocation: user.ipLocation,
    momentsCount: user.momentsCount,
  }
}
