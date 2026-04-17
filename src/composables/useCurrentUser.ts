// src/composables/useCurrentUser.ts
// 当前登录用户数据管理 - 基于 Vue Query

import { computed, ref } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { globalData, updateUserInfo } from '@/services/dataService'
import { fetchUserById } from '@/data/user-profile'
import { adaptCurrentUser, type CurrentUserProfile } from './useCurrentUser.types'

export type { CurrentUserProfile }

/** Query Keys */
export const currentUserKeys = {
  all: ['currentUser'] as const,
  profile: () => [...currentUserKeys.all, 'profile'] as const,
  stats: () => [...currentUserKeys.all, 'stats'] as const,
}

/**
 * 获取当前登录用户完整资料（Vue Query）
 *
 * 返回：
 * - currentUser    完整用户资料（AdaptedCurrentUserProfile）
 * - stats          社交统计（喜欢我的、最近来访、我喜欢的）
 * - isLoading      加载状态
 * - updateNickname 更新昵称方法
 */
export function useCurrentUser() {
  const queryClient = useQueryClient()

  // 从 globalData 读取当前登录用户 ID（响应式）
  const myUserId = computed(() => globalData.currentUser.id || 1)

  // ---- 用户完整资料（从 user-profile 数据源获取）----
  const {
    data: userProfile,
    isLoading,
    error,
  } = useQuery({
    queryKey: computed(() => currentUserKeys.profile()),
    queryFn: async () => {
      const user = await fetchUserById(myUserId.value)
      return adaptCurrentUser(user, globalData.currentUser)
    },
    staleTime: 5 * 60 * 1000, // 5分钟缓存
    retry: 1,
  })

  // ---- 社交统计（模拟，后续替换为真实 API）----
  const stats = useQuery({
    queryKey: computed(() => currentUserKeys.stats()),
    queryFn: async (): Promise<{
      myLikes: number
      likesMe: number
      likesNew: number
      visitors: number
      visitorsNew: number
      coins: number
    }> => {
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 200))
      return {
        myLikes: globalData.currentUser.likedMoments.length + globalData.currentUser.likedPosts.length || 3,
        likesMe: 42,
        likesNew: 1,
        visitors: 413,
        visitorsNew: 2,
        coins: 34,
      }
    },
    staleTime: 60 * 1000, // 1分钟缓存
  })

  // ---- 更新用户信息 ----
  const updateMutation = useMutation({
    mutationFn: async (data: Partial<typeof globalData.currentUser>) => {
      await updateUserInfo(data)
      return data
    },
    onSuccess: () => {
      // 刷新用户资料缓存
      queryClient.invalidateQueries({ queryKey: currentUserKeys.profile() })
    },
  })

  // ---- 当前用户在 globalData 中的基础信息（响应式）----
  const baseInfo = computed(() => globalData.currentUser)

  return {
    /** 完整用户资料（含昵称、头像、认证等） */
    currentUser: userProfile,
    /** globalData 中的基础信息（nickname、avatar，实时响应式） */
    baseInfo,
    /** 社交统计（喜欢/来访/成家币） */
    statsData: stats.data,
    statsLoading: stats.isLoading,
    isLoading,
    error,
    /** 更新用户信息 */
    updateUser: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
  }
}
