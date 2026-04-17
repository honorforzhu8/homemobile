// Vue Query Composable - 全自动数据管理
import { computed, isRef, type Ref } from 'vue'
import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/vue-query'
import {
  fetchPostDetail,
  fetchPostComments,
  fetchLikeUsers,
  togglePostLike,
  toggleFollow,
  submitComment,
  toggleCommentLike,
  type PostDetail,
  type PostComment,
  type LikeUser,
} from '@/api/post'

// 重新导出类型
export type { PostDetail, PostComment, LikeUser } from '@/api/post'

// ==================== 类型辅助 ====================

type MaybeRef<T> = T | Ref<T>

function unref<T>(val: MaybeRef<T>): T {
  return isRef(val) ? val.value : val
}

// Query Keys - 用于缓存管理
export const postKeys = {
  all: ['posts'] as const,
  detail: (postId: number) => [...postKeys.all, 'detail', postId] as const,
  comments: (postId: number) => [...postKeys.all, 'comments', postId] as const,
  likeUsers: (postId: number) => [...postKeys.all, 'likeUsers', postId] as const,
}

// ==================== Composables ====================

/**
 * 获取帖子详情
 * @param postId 帖子ID（响应式 ref）
 * @param options 额外的 query 选项
 */
export function usePostDetail(
  postId: MaybeRef<number>,
  options?: Partial<UseQueryOptions<PostDetail, Error>>
) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: computed(() => postKeys.detail(unref(postId))),
    queryFn: () => fetchPostDetail(unref(postId)),
    enabled: computed(() => unref(postId) > 0),
    staleTime: 0, // 开发环境下禁用缓存，确保数据最新
    ...options,
  })

  return {
    post: data,
    isLoading,
    error,
    refetch,
  }
}

/**
 * 获取帖子评论列表
 * @param postId 帖子ID（响应式 ref）
 */
export function usePostComments(postId: MaybeRef<number>) {
  const { data, isLoading, error } = useQuery({
    queryKey: computed(() => postKeys.comments(unref(postId))),
    queryFn: () => fetchPostComments(unref(postId)),
    enabled: computed(() => unref(postId) > 0),
    staleTime: 3 * 60 * 1000, // 3分钟内数据视为新鲜
  })

  return {
    comments: computed(() => data.value || []),
    isLoading,
    error,
  }
}

/**
 * 获取点赞用户列表
 * @param postId 帖子ID（响应式 ref）
 */
export function useLikeUsers(postId: MaybeRef<number>) {
  const { data, isLoading } = useQuery({
    queryKey: computed(() => postKeys.likeUsers(unref(postId))),
    queryFn: () => fetchLikeUsers(unref(postId)),
    enabled: computed(() => unref(postId) > 0),
    staleTime: 5 * 60 * 1000,
  })

  return {
    likeUsers: computed(() => data.value || []),
    isLoading,
  }
}

/**
 * 点赞/取消点赞帖子
 * @param postId 帖子ID
 */
export function useTogglePostLike(postId: MaybeRef<number>) {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: async ({ isLiked }: { isLiked: boolean }) => {
      return togglePostLike(unref(postId), isLiked)
    },
    onSuccess: () => {
      // 成功后刷新帖子详情（更新点赞数）
      queryClient.invalidateQueries({ queryKey: postKeys.detail(unref(postId)) })
    },
  })

  return {
    toggleLike: mutation.mutate,
    isPending: mutation.isPending,
  }
}

/**
 * 关注/取消关注用户
 */
export function useToggleFollow() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: ({ userId, isFollowing }: { userId: number; isFollowing: boolean }) => {
      return toggleFollow(userId, isFollowing)
    },
    onSuccess: (_, variables) => {
      // 刷新对应用户的帖子详情
      queryClient.invalidateQueries({ queryKey: postKeys.detail(variables.userId) })
    },
  })

  return {
    toggleFollow: mutation.mutate,
    isPending: mutation.isPending,
  }
}

/**
 * 提交评论
 * @param postId 帖子ID
 */
export function useSubmitComment(postId: MaybeRef<number>) {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: (content: string) => submitComment(unref(postId), content),
    onSuccess: () => {
      // 成功后刷新评论列表
      queryClient.invalidateQueries({ queryKey: postKeys.comments(unref(postId)) })
      // 同时刷新帖子详情（更新评论数）
      queryClient.invalidateQueries({ queryKey: postKeys.detail(unref(postId)) })
    },
  })

  return {
    submitComment: (content: string) => mutation.mutateAsync(content),
    isPending: mutation.isPending,
  }
}

/**
 * 点赞/取消点赞评论
 */
export function useToggleCommentLike(postId: MaybeRef<number>) {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: ({ commentId, isLiked }: { commentId: number; isLiked: boolean }) => {
      return toggleCommentLike(commentId, isLiked)
    },
    onSuccess: () => {
      // 刷新评论列表
      queryClient.invalidateQueries({ queryKey: postKeys.comments(unref(postId)) })
    },
  })

  return {
    toggleCommentLike: mutation.mutate,
    isPending: mutation.isPending,
  }
}

// ==================== 组合 Composable ====================

/**
 * 帖子详情页完整数据管理
 * 整合帖子详情、评论、点赞用户等所有数据
 * @param postId 帖子ID（响应式 ref）
 */
export function usePost(postId: MaybeRef<number>) {
  // 获取帖子详情
  const { post, isLoading: isPostLoading, error: postError } = usePostDetail(postId)
  
  // 获取评论列表
  const { comments, isLoading: isCommentsLoading } = usePostComments(postId)
  
  // 获取点赞用户
  const { likeUsers, isLoading: isLikeUsersLoading } = useLikeUsers(postId)
  
  // 操作 mutations
  const { toggleLike, isPending: isLiking } = useTogglePostLike(postId)
  const { submitComment: submit, isPending: isSubmitting } = useSubmitComment(postId)
  const { toggleCommentLike: toggleComment, isPending: isTogglingComment } = useToggleCommentLike(postId)
  const { toggleFollow: follow, isPending: isFollowing } = useToggleFollow()

  // 计算属性
  const isLoading = computed(() => 
    isPostLoading.value || isCommentsLoading.value || isLikeUsersLoading.value
  )
  
  const commentsCount = computed(() => comments.value.length)

  return {
    // 数据
    post,
    comments,
    likeUsers,
    commentsCount,
    
    // 状态
    isLoading,
    isPostLoading,
    isCommentsLoading,
    error: postError,
    
    // 操作
    toggleLike: (isLiked: boolean) => toggleLike({ isLiked }),
    submitComment: (content: string) => submit(content),
    toggleCommentLike: (commentId: number, isLiked: boolean) => toggleComment({ commentId, isLiked }),
    toggleFollow: (userId: number, isFollowing: boolean) => follow({ userId, isFollowing }),

    // 操作状态
    isLiking,
    isSubmitting,
    isTogglingComment,
    isFollowing,
  }
}
