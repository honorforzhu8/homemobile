// src/composables/useMessages.ts
// 消息列表和聊天数据管理 - 基于 Vue Query

import { computed, ref } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { globalData } from '@/services/dataService'

/** Query Keys */
export const messageKeys = {
  all: ['messages'] as const,
  list: () => [...messageKeys.all, 'list'] as const,
  detail: (id: number) => [...messageKeys.all, 'detail', id] as const,
  chat: (id: number) => [...messageKeys.all, 'chat', id] as const,
}

/** 消息列表项类型 */
export interface MessageListItem {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  gender?: 'male' | 'female' | 'system'
  isOfficial?: boolean
  isSystem?: boolean
  hasHeart?: boolean
}

/** 聊天消息类型 */
export interface ChatMessage {
  id: number
  content: string
  isMe: boolean
  time: string
  type?: 'text' | 'image' | 'voice' | 'system'
  imageUrl?: string
  duration?: number
}

/** 聊天详情类型 */
export interface ChatDetail {
  id: number
  name: string
  avatar: string
  gender?: 'male' | 'female' | 'system'
  isOfficial?: boolean
  isSystem?: boolean
  hasHeart?: boolean
  online?: boolean
  lastSeen?: string
}

/**
 * 获取消息列表（Vue Query）
 */
export function useMessageList() {
  return useQuery({
    queryKey: messageKeys.list(),
    queryFn: async (): Promise<MessageListItem[]> => {
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // 从 globalData 获取消息列表数据
      const messages: MessageListItem[] = [
        {
          id: 1,
          name: 'Ying',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          lastMessage: '嗯啊，理解理解',
          time: '10:23',
          unread: 1,
          gender: 'female',
          hasHeart: true,
        },
        {
          id: 2,
          name: '亲宝小助手',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=🌿&backgroundColor=07c160&textColor=ffffff',
          lastMessage: '购买的增值服务：家园币-500个已到账。...',
          time: '昨天 11:42',
          unread: 0,
          gender: 'system',
          isOfficial: true,
        },
        {
          id: 3,
          name: '悄悄话',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=XZ&backgroundColor=7c6bff&textColor=ffffff',
          lastMessage: '柠檬茶一:冒昧的问一下你是什么专业？觉...',
          time: '昨天 11:51',
          unread: 0,
          gender: 'system',
          isSystem: true,
        },
        {
          id: 4,
          name: '亲宝官方',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=GF&backgroundColor=ff6b9d&textColor=ffffff',
          lastMessage: '欢迎使用亲宝服务',
          time: '03月29日',
          unread: 0,
          gender: 'system',
          isOfficial: true,
        },
        {
          id: 5,
          name: '小明',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          lastMessage: '周末有空一起吃饭吗？',
          time: '03月28日',
          unread: 2,
          gender: 'male',
        },
        {
          id: 6,
          name: '苏珊娜',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
          lastMessage: '都好',
          time: '03月28日',
          unread: 0,
          gender: 'female',
        },
      ]
      
      return messages
    },
    staleTime: 30 * 1000, // 30秒缓存
    retry: 1,
  })
}

/**
 * 获取聊天详情（Vue Query）
 */
export function useChatDetail(chatId: number) {
  return useQuery({
    queryKey: messageKeys.detail(chatId),
    queryFn: async (): Promise<ChatDetail | null> => {
      if (!chatId) return null
      
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 200))
      
      // 根据 ID 返回对应的聊天详情
      const chatDetails: Record<number, ChatDetail> = {
        1: {
          id: 1,
          name: 'Ying',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          gender: 'female',
          hasHeart: true,
          online: true,
          lastSeen: '刚刚',
        },
        2: {
          id: 2,
          name: '亲宝小助手',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=QT&backgroundColor=07c160&textColor=ffffff',
          gender: 'system',
          isOfficial: true,
        },
        3: {
          id: 3,
          name: '悄悄话',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=XZ&backgroundColor=7c6bff&textColor=ffffff',
          gender: 'system',
          isSystem: true,
        },
        4: {
          id: 4,
          name: '亲宝官方',
          avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=GF&backgroundColor=ff6b9d&textColor=ffffff',
          gender: 'system',
          isOfficial: true,
        },
        5: {
          id: 5,
          name: '小明',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          gender: 'male',
          online: false,
          lastSeen: '2小时前',
        },
        6: {
          id: 6,
          name: '苏珊娜',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
          gender: 'female',
          online: true,
          lastSeen: '刚刚',
        },
      }
      
      return chatDetails[chatId] || null
    },
    staleTime: 5 * 60 * 1000, // 5分钟缓存
    retry: 1,
    enabled: !!chatId,
  })
}

/**
 * 获取聊天消息列表（Vue Query）
 */
export function useChatMessages(chatId: number) {
  return useQuery({
    queryKey: messageKeys.chat(chatId),
    queryFn: async (): Promise<ChatMessage[]> => {
      if (!chatId) return []
      
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 400))
      
      // 根据聊天类型返回不同的消息
      const isOfficial = chatId === 2 || chatId === 4
      const isSystem = chatId === 3
      
      if (isOfficial || isSystem) {
        // 官方/系统消息
        return [
          {
            id: 1,
            content: '购买的增值服务：成家币-500个已到账。已自动为您开具发票，可更新至最新版本并前往【我的/帮助与客服/发票中心】查看。',
            isMe: false,
            time: '昨天 11:42',
            type: 'system',
          },
        ]
      }
      
      // 普通聊天消息
      return [
        { id: 1, content: '你好！在干嘛呢？', isMe: false, time: '09:10' },
        { id: 2, content: '刚忙完工作，你在忙什么？', isMe: true, time: '09:12' },
        { id: 3, content: '我呀，正在准备周末的聚会', isMe: false, time: '09:15' },
        { id: 4, content: '周末一起去逛街吧～', isMe: false, time: '09:15' },
      ]
    },
    staleTime: 60 * 1000, // 1分钟缓存
    retry: 1,
    enabled: !!chatId,
  })
}

/**
 * 发送消息（Vue Mutation）
 */
export function useSendMessage() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async ({
      chatId,
      content,
      type = 'text',
    }: {
      chatId: number
      content: string
      type?: 'text' | 'image' | 'voice'
    }): Promise<ChatMessage> => {
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 200))
      
      const newMessage: ChatMessage = {
        id: Date.now(),
        content,
        isMe: true,
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        type,
      }
      
      return newMessage
    },
    onSuccess: (newMessage, { chatId }) => {
      // 更新聊天消息缓存
      queryClient.setQueryData(messageKeys.chat(chatId), (old: ChatMessage[] = []) => {
        return [...old, newMessage]
      })
      
      // 更新消息列表中的最后一条消息
      queryClient.setQueryData(messageKeys.list(), (old: MessageListItem[] = []) => {
        return old.map(item => {
          if (item.id === chatId) {
            return {
              ...item,
              lastMessage: newMessage.content,
              time: '刚刚',
            }
          }
          return item
        })
      })
    },
  })
}

/**
 * 标记消息为已读（Vue Mutation）
 */
export function useMarkAsRead() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (chatId: number): Promise<void> => {
      // 模拟网络请求
      await new Promise(resolve => setTimeout(resolve, 100))
    },
    onSuccess: (_, chatId) => {
      // 更新消息列表中的未读数
      queryClient.setQueryData(messageKeys.list(), (old: MessageListItem[] = []) => {
        return old.map(item => {
          if (item.id === chatId) {
            return { ...item, unread: 0 }
          }
          return item
        })
      })
    },
  })
}
