/**
 * src/services/userService.ts
 * 用户详细信息服务 - 使用 Vue Query 补充不完善的数据
 */
import { useQuery } from '@tanstack/vue-query'

/** 用户详细信息接口 */
export interface UserDetail {
  id: number
  name: string
  avatar?: string
  gender?: 'male' | 'female'
  age?: number
  city?: string
  occupation?: string
  school?: string
}

/** 模拟用户详细信息数据库 */
const userDetailDatabase: Record<number, UserDetail> = {
  21: {
    id: 21,
    name: '小花',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    gender: 'female',
    age: 26,
    city: '杭州',
    occupation: '互联网运营',
    school: '浙江大学',
  },
  22: {
    id: 22,
    name: 'CC',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    gender: 'female',
    age: 28,
    city: '北京',
    occupation: '产品经理',
    school: '北京大学',
  },
  23: {
    id: 23,
    name: '小雅',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    gender: 'female',
    age: 25,
    city: '上海',
    occupation: 'HRBP',
    school: '复旦大学',
  },
  3: {
    id: 3,
    name: '阳光男孩',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male',
    age: 29,
    city: '杭州',
    occupation: '互联网程序员',
    school: '浙江大学',
  },
  13: {
    id: 13,
    name: '秦腔老陕',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male',
    age: 36,
    city: '北京',
    occupation: '陕西西安人',
    school: '',
  },
  18: {
    id: 18,
    name: '深夜emo',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    gender: 'male',
    age: 30,
    city: '上海',
    occupation: '树洞用户',
    school: '',
  },
  20: {
    id: 20,
    name: '上交老学长',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male',
    age: 33,
    city: '上海',
    occupation: 'AI+教育创业者',
    school: '上海交大',
  },
}

/**
 * 获取用户详细信息
 * @param userId 用户ID
 */
export async function fetchUserDetail(userId: number): Promise<UserDetail | null> {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 100))

  const userDetail = userDetailDatabase[userId]
  if (userDetail) {
    return userDetail
  }

  return null
}

/**
 * 使用 Vue Query 获取用户详细信息
 * @param userId 用户ID
 */
export function useUserDetail(userId: number) {
  return useQuery({
    queryKey: ['userDetail', userId],
    queryFn: () => fetchUserDetail(userId),
    enabled: userId > 0,
    staleTime: 5 * 60 * 1000, // 5分钟内不重新请求
  })
}

/**
 * 批量获取用户详细信息
 * @param userIds 用户ID数组
 */
export async function fetchUserDetails(userIds: number[]): Promise<Map<number, UserDetail>> {
  const promises = userIds.map(id => fetchUserDetail(id))
  const results = await Promise.all(promises)

  const userDetailMap = new Map<number, UserDetail>()
  userIds.forEach((id, index) => {
    if (results[index]) {
      userDetailMap.set(id, results[index]!)
    }
  })

  return userDetailMap
}
